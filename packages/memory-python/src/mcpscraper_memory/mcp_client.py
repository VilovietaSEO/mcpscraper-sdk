from __future__ import annotations

import base64
import itertools
import json
import time
from typing import Any

import requests

from ._mcp_generated_client import GeneratedMcpToolsClient
from .client_attribution import ClientAttribution, ResponseCallback, client_attribution_headers, notify_response


_MCP_PROTOCOL_VERSION = "2026-07-28"


def _mcp_request_parts(
    method: str, request_id: int, params: dict[str, Any],
) -> tuple[dict[str, Any], dict[str, str]]:
    payload = {
        "jsonrpc": "2.0",
        "id": request_id,
        "method": method,
        "params": {
            **params,
            "_meta": {
                "io.modelcontextprotocol/protocolVersion": _MCP_PROTOCOL_VERSION,
                "io.modelcontextprotocol/clientCapabilities": {},
                "io.modelcontextprotocol/clientInfo": {"name": "mcpscraper-python", "version": "1"},
            },
        },
    }
    headers = {"mcp-protocol-version": _MCP_PROTOCOL_VERSION, "mcp-method": method}
    name = params.get("name")
    if isinstance(name, str):
        plain = bool(name) and name == name.strip() and all(32 <= ord(c) <= 126 for c in name) and not name.startswith("=?base64?")
        headers["mcp-name"] = name if plain else "=?base64?" + base64.b64encode(name.encode("utf-8")).decode("ascii") + "?="
    return payload, headers


class McpToolError(RuntimeError):
    def __init__(
        self,
        message: str,
        *,
        http_status: int | None = None,
        rpc_code: int | None = None,
        data: Any = None,
        tool_error: Any = None,
        request_id: str | None = None,
    ) -> None:
        super().__init__(message)
        self.http_status = http_status
        self.rpc_code = rpc_code
        self.data = data
        self.tool_error = tool_error
        self.request_id = request_id


def _parse_json_rpc_response(response: requests.Response) -> dict[str, Any]:
    # JSON-RPC and SSE are UTF-8; requests otherwise assumes Latin-1 for
    # text/event-stream without a charset, corrupting non-ASCII review text.
    raw = response.content.decode("utf-8-sig").strip()
    if not raw:
        raise McpToolError("MCP endpoint returned an empty response")
    is_sse = response.headers.get("content-type", "").split(";")[0].strip().lower() == "text/event-stream"
    if not is_sse and not raw.startswith(("event:", "data:", ":")):
        return json.loads(raw)
    payloads: list[dict[str, Any]] = []
    data: list[str] = []
    # Only protocol CR/LF characters delimit lines. str.splitlines also splits
    # valid Unicode characters inside JSON strings (for example U+2028).
    for line in raw.replace("\r\n", "\n").replace("\r", "\n").split("\n") + [""]:
        if not line:
            payload = "\n".join(data)
            data.clear()
            if payload and payload != "[DONE]":
                payloads.append(json.loads(payload))
        elif line.startswith("data:"):
            value = line[5:]
            data.append(value[1:] if value.startswith(" ") else value)
    if not payloads:
        raise McpToolError("MCP SSE response contained no JSON-RPC data event")
    responses = [item for item in payloads if "id" in item and ("result" in item or "error" in item)]
    return responses[-1] if responses else payloads[-1]


class McpToolsClient(GeneratedMcpToolsClient):
    """Typed access to every tool exposed by https://mcpscraper.dev/mcp."""

    def __init__(
        self,
        api_key: str,
        base_url: str = "https://mcpscraper.dev",
        session: requests.Session | None = None,
        list_retries: int = 2,
        retry_delay_s: float = 0.25,
        request_timeout: float = 590.0,
        *,
        client_attribution: ClientAttribution | None = None,
        on_response: ResponseCallback | None = None,
    ) -> None:
        self._client_headers = client_attribution_headers(client_attribution)
        self._on_response = on_response
        self.last_request_id: str | None = None
        self._api_key = api_key
        self._base_url = base_url.rstrip("/")
        self._session = session or requests.Session()
        self._rpc_id = itertools.count(1)
        self._list_retries = list_retries
        self._retry_delay_s = retry_delay_s
        self._request_timeout = request_timeout
        super().__init__(self._call_tool)

    def _request(self, method: str, params: dict[str, Any] | None = None) -> Any:
        result, _request_id = self._request_with_receipt(method, params)
        return result

    def _request_with_receipt(self, method: str, params: dict[str, Any] | None = None) -> tuple[Any, str | None]:
        payload, routing_headers = _mcp_request_parts(method, next(self._rpc_id), params or {})
        attempts = self._list_retries + 1 if method == "tools/list" else 1
        response = None
        for attempt in range(attempts):
            try:
                response = self._session.post(
                    f"{self._base_url}/mcp",
                    headers={
                        **self._client_headers,
                        **routing_headers,
                        "x-api-key": self._api_key,
                        "content-type": "application/json",
                        "accept": "application/json, text/event-stream",
                    },
                    json=payload,
                    timeout=self._request_timeout,
                )
            except requests.Timeout as error:
                envelope = {
                    "error_code": "mcp_request_timeout",
                    "error_type": "timeout",
                    "message": f"The client stopped waiting after {self._request_timeout:g}s. This does not prove server-side work stopped; poll a known job when one exists.",
                    "retryable": True,
                }
                raise McpToolError(envelope["message"], http_status=408, tool_error=envelope) from error
            request_id = response.headers.get("x-mcp-request-id")
            self.last_request_id = request_id
            notify_response(self._on_response, {"request_id": request_id, "status": response.status_code})
            transient_discovery_failure = method == "tools/list" and response.status_code in (502, 503, 504)
            if not transient_discovery_failure or attempt == attempts - 1:
                break
            time.sleep(self._retry_delay_s * (attempt + 1))
        assert response is not None
        if not response.ok:
            try:
                error_body = response.json()
            except ValueError:
                error_body = response.text
            message = (
                error_body.get("message")
                if isinstance(error_body, dict) and isinstance(error_body.get("message"), str)
                else f'HTTP {response.status_code} calling MCP method "{method}"'
            )
            raise McpToolError(
                message,
                http_status=response.status_code,
                data=error_body,
                tool_error=error_body if isinstance(error_body, dict) and isinstance(error_body.get("error_code"), str) else None,
                request_id=request_id,
            )
        try:
            body = _parse_json_rpc_response(response)
        except McpToolError as error:
            error.request_id = request_id
            raise
        except ValueError as error:
            raise McpToolError("MCP endpoint returned invalid JSON", request_id=request_id) from error
        if body.get("error"):
            error = body["error"]
            raise McpToolError(
                error.get("message", f'MCP method "{method}" failed'),
                rpc_code=error.get("code"),
                data=error.get("data"),
                request_id=request_id,
            )
        if "result" not in body:
            raise McpToolError(f'MCP method "{method}" returned no result', request_id=request_id)
        return body["result"], request_id

    def list_tools(self) -> list[dict[str, Any]]:
        result = self._request("tools/list")
        return result.get("tools", [])

    def describe_tool(self, name: str) -> dict[str, Any] | None:
        return next((tool for tool in self.list_tools() if tool.get("name") == name), None)

    def call_tool(self, name: str, args: dict[str, Any] | None = None) -> Any:
        return self._call_tool(name, args or {})

    @staticmethod
    def _parsed_tool_value(result: dict[str, Any]) -> Any:
        text_block = next(
            (block.get("text") for block in result.get("content", []) if block.get("type") == "text"),
            None,
        )
        parsed: Any = text_block
        if isinstance(text_block, str):
            try:
                parsed = json.loads(text_block)
            except ValueError:
                parsed = text_block
        if "structuredContent" in result:
            parsed = result["structuredContent"]
        return parsed

    def call_tool_result(self, name: str, args: dict[str, Any] | None = None) -> dict[str, Any]:
        """Return the complete MCP tool result, preserving image/audio/resource content blocks."""
        result, request_id = self._request_with_receipt("tools/call", {"name": name, "arguments": args or {}})
        parsed = self._parsed_tool_value(result)
        if result.get("isError"):
            message = (
                parsed.get("message")
                if isinstance(parsed, dict) and "message" in parsed
                else parsed
                if isinstance(parsed, str)
                else f'Tool "{name}" failed'
            )
            raise McpToolError(str(message), tool_error=parsed, request_id=request_id)
        return result

    def _call_tool(self, name: str, arguments: dict[str, Any]) -> Any:
        result = self.call_tool_result(name, arguments)
        parsed = self._parsed_tool_value(result)
        return parsed
