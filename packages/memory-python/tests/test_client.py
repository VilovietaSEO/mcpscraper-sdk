import json

import pytest
import responses

from mcpscraper_memory import MemoryClient, MemoryApiError, McpToolsClient
from mcpscraper_memory._mcp_generated_client import MCP_TOOL_BINDINGS, MCP_TOOL_COUNT
BASE_URL = "https://mcpscraper.dev/mcp"


@responses.activate
def test_documented_memory_search_sends_hosted_protocol_and_parses_structured_content():
    captured = {}

    def handler(request):
        captured["body"] = json.loads(request.body)
        assert request.headers["mcp-protocol-version"] == "2026-07-28"
        assert request.headers["mcp-method"] == "tools/call"
        assert request.headers["mcp-name"] == "memory-search"
        assert captured["body"]["params"]["_meta"] == {
            "io.modelcontextprotocol/protocolVersion": "2026-07-28",
            "io.modelcontextprotocol/clientCapabilities": {},
            "io.modelcontextprotocol/clientInfo": {"name": "mcpscraper-python", "version": "1"},
        }
        return (
            200,
            {},
            json.dumps(
                {
                    "jsonrpc": "2.0",
                    "id": captured["body"]["id"],
                    "result": {"structuredContent": {"ok": True, "results": [{"text": "hello", "source": "note:a", "score": 0.9}]}},
                }
            ),
        )

    responses.add_callback(responses.POST, BASE_URL, callback=handler, content_type="application/json")

    client = MemoryClient(api_key="sk_test")
    result = client.memory.search(query="hello world")

    assert captured["body"]["method"] == "tools/call"
    assert captured["body"]["params"]["name"] == "memory-search"
    assert captured["body"]["params"]["arguments"] == {"query": "hello world"}
    assert result.ok is True
    assert result.results[0]["text"] == "hello"


@responses.activate
def test_files_file_asset_save_exposes_original_attachment_persistence():
    captured = {}

    def handler(request):
        captured["body"] = json.loads(request.body)
        return (
            200,
            {},
            json.dumps(
                {
                    "jsonrpc": "2.0",
                    "id": captured["body"]["id"],
                    "result": {"structuredContent": {"ok": True, "reusedObject": False}},
                }
            ),
        )

    responses.add_callback(responses.POST, BASE_URL, callback=handler, content_type="application/json")

    result = MemoryClient(api_key="sk_test").files.file_asset_save(
        artifactId="artifact_gmail_attachment_1",
        title="invoice.pdf",
        idempotencyKey="gmail-import-attachment-1",
    )

    assert captured["body"]["params"]["name"] == "file_asset_save"
    assert captured["body"]["params"]["arguments"] == {
        "artifactId": "artifact_gmail_attachment_1",
        "title": "invoice.pdf",
        "idempotencyKey": "gmail-import-attachment-1",
    }
    assert result.ok is True


@responses.activate
def test_mcp_tools_client_preserves_native_image_content():
    responses.add(
        responses.POST,
        "https://mcpscraper.dev/mcp",
        json={
            "jsonrpc": "2.0",
            "id": 1,
            "result": {
                "content": [
                    {"type": "text", "text": "# Creative"},
                    {"type": "image", "data": "iVBORw0KGgo=", "mimeType": "image/png"},
                ],
                "structuredContent": {"ok": True},
            },
        },
        status=200,
    )
    result = McpToolsClient(api_key="sk_test").call_tool_result(
        "meta_ad_creative_media", {"connectionId": "conn_1", "adId": "12345"}
    )
    assert result["content"][1]["type"] == "image"
    assert result["content"][1]["data"] == "iVBORw0KGgo="


@responses.activate
def test_mcp_tools_client_parses_hosted_sse_response():
    structured = {
        "balanceCredits": 100,
        "matchedCost": None,
        "costs": [],
        "ledger": [],
        "concurrency": None,
        "connectedAccounts": None,
    }
    responses.add(
        responses.POST,
        "https://mcpscraper.dev/mcp",
        body=f'event: message\ndata: {json.dumps({"jsonrpc": "2.0", "id": 1, "result": {"structuredContent": structured}})}\n\n',
        status=200,
        content_type="text/event-stream",
    )

    result = McpToolsClient(api_key="sk_test").billing.credits_info()
    assert result.balance_credits == 100


@responses.activate
def test_access_headers_use_the_single_scraper_key():
    captured = {}

    def handler(request):
        captured["headers"] = dict(request.headers)
        captured["body"] = json.loads(request.body)
        vault = {"vault": "Ideas", "handle": "Ideas", "role": "owner", "notes": 3, "bytes": 1024, "kind": "notes"}
        return (200, {}, json.dumps({"jsonrpc": "2.0", "id": 1, "result": {"structuredContent": {"ok": True, "vaults": [vault]}}}))

    responses.add_callback(responses.POST, BASE_URL, callback=handler, content_type="application/json")

    client = MemoryClient(api_key="sk_test")
    result = client.vaults.list_vaults()

    assert captured["headers"]["accept"] == "application/json, text/event-stream"
    assert captured["headers"]["x-api-key"] == "sk_test"
    assert captured["body"]["params"]["name"] == "list-vaults"
    assert result.ok is True


def test_retired_memory_key_mutations_fail_without_a_request():
    client = MemoryClient(api_key="sk_test")
    with pytest.raises(MemoryApiError, match="Legacy Memory key issuance"):
        client.access.issue_key(granteeIdentity="fixture@example.test", vaults=["Personal"])


@responses.activate
def test_json_rpc_error_raises_memory_api_error():
    responses.add(
        responses.POST,
        BASE_URL,
        json={"jsonrpc": "2.0", "id": 1, "error": {"code": -32602, "message": "Invalid params"}},
        status=200,
    )

    client = MemoryClient(api_key="sk_test")
    with pytest.raises(MemoryApiError, match="Invalid params"):
        client.memory.search(query="x")


@responses.activate
def test_mcp_tool_level_is_error_raises_memory_api_error():
    responses.add(
        responses.POST,
        BASE_URL,
        json={
            "jsonrpc": "2.0",
            "id": 1,
            "result": {"content": [{"type": "text", "text": json.dumps({"message": "vault not found"})}], "isError": True},
        },
        status=200,
    )

    client = MemoryClient(api_key="sk_test")
    with pytest.raises(MemoryApiError, match="vault not found"):
        client.vaults.list_vaults()


@responses.activate
def test_non_2xx_http_response_raises_memory_api_error():
    responses.add(responses.POST, BASE_URL, body="server error", status=500)

    client = MemoryClient(api_key="sk_test")
    with pytest.raises(MemoryApiError) as exc_info:
        client.memory.search(query="x")
    assert exc_info.value.http_status == 500


@responses.activate
def test_direct_research_and_crm_namespaces_preserve_domain_specific_wire_names():
    calls = []

    def handler(request):
        body = json.loads(request.body)
        calls.append(body["params"])
        return (200, {}, json.dumps({"jsonrpc": "2.0", "id": body["id"], "result": {"structuredContent": {"ok": True, "message": "accepted"}}}))

    responses.add_callback(responses.POST, BASE_URL, callback=handler, content_type="application/json")
    client = MemoryClient(api_key="sk_test")
    client.research.person_capture(
        baseRevision=0,
        idempotencyKey="research-person-1",
        displayName="Synthetic Historical Person",
        sourceEvidence=[{"sourceRef": "https://example.test/source"}],
        lineage={"sensitivity": "public", "observedAt": "2026-09-01T00:00:00.000Z"},
    )
    client.crm.person_upsert(
        idempotencyKey="crm-person-1",
        displayName="Synthetic Coworker",
        relationshipTypes=["coworker"],
    )

    assert [call["name"] for call in calls] == ["research-person-capture", "crm-person-upsert"]


def test_governed_models_reject_cross_domain_unknown_fields():
    from pydantic import ValidationError
    from mcpscraper_memory.direct_models.research_person_capture import ResearchPersonCaptureInput
    from mcpscraper_memory.direct_models.crm_person_upsert import CrmPersonUpsertInput

    with pytest.raises(ValidationError):
        ResearchPersonCaptureInput(
            baseRevision=0,
            idempotencyKey="research-person-2",
            displayName="Synthetic Historical Person",
            sourceEvidence=[{"sourceRef": "https://example.test/source"}],
            lineage={"sensitivity": "public", "observedAt": "2026-09-01T00:00:00.000Z"},
            relationshipTypes=["prospect"],
        )
    with pytest.raises(ValidationError):
        CrmPersonUpsertInput(
            idempotencyKey="crm-person-2",
            displayName="Synthetic Coworker",
            relationshipTypes=["coworker"],
            sourceEvidence=[{"sourceRef": "https://example.test/source"}],
        )


def test_unified_bindings_contain_every_contract_tool():
    assert MCP_TOOL_COUNT == len(MCP_TOOL_BINDINGS)
    names = {binding["name"] for binding in MCP_TOOL_BINDINGS}
    assert len(set(names)) == MCP_TOOL_COUNT
    assert {
        "export_connected_service_data",
        "export_search_console_table_data",
        "renew_connected_data_download",
        "describe_service_connection_tool",
        "import_service_connection_to_memory",
        "archive_read",
        "create_artifact_template",
    } <= names


@responses.activate
def test_artifact_templates_keep_exact_unified_wire_name_without_scheduling():
    captured = []

    def handler(request):
        body = json.loads(request.body)
        captured.append(body)
        return (200, {}, json.dumps({"jsonrpc": "2.0", "id": body["id"],
                                    "result": {"structuredContent": {"ok": True, "presets": [], "templates": []}}}))

    responses.add_callback(responses.POST, BASE_URL, callback=handler, content_type="application/json")
    client = McpToolsClient(api_key="sk_test")
    templates = client.artifacts.list_artifact_templates(status="all")
    assert captured[0]["params"] == {"name": "list_artifact_templates", "arguments": {"status": "all"}, "_meta": {"io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}, "io.modelcontextprotocol/clientInfo": {"name": "mcpscraper-python", "version": "1"}}}
    assert templates.templates == []
    assert not hasattr(client, "schedule")
    assert not hasattr(MemoryClient(api_key="sk_test"), "schedule")
    assert not any("schedule" in name for name in {binding["name"] for binding in MCP_TOOL_BINDINGS})


@responses.activate
def test_memory_package_unified_client_calls_scraper_and_memory_tools():
    session_result = {
        "ok": True,
        "tool": "browser_list_sessions",
        "session_id": None,
        "sessions": [],
        "count": 0,
    }
    responses.add(
        responses.POST,
        "https://mcpscraper.dev/mcp",
        json={"jsonrpc": "2.0", "id": 1, "result": {"structuredContent": session_result}},
        status=200,
    )
    client = McpToolsClient(api_key="sk_test")
    result = client.browser.list_sessions()
    sent_body = json.loads(responses.calls[0].request.body)
    assert sent_body["params"]["name"] == "browser_list_sessions"
    assert result.model_dump(by_alias=True) == session_result
