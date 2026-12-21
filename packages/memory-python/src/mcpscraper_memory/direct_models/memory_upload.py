from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field


class MemoryUploadInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    api_key: str | None = Field(None, alias="apiKey", description="Caller API key (Bearer secret). Optional when the MCP session is already authenticated; the server resolves auth from the session.")
    session_id: str | None = Field(None, alias="sessionId", description="Session identifier used to resolve the active vault and per-session state. Optional; defaults to the current MCP session.")
    vault: str | None = Field(None, alias="vault", description="Vault to upload into. Optional; defaults to the session active vault, then the first vault the caller is entitled to.")
    path: str = Field(..., alias="path", description="Vault-relative path to store the document at, e.g. docs/handbook. Writing an existing path replaces it.")
    content: str = Field(..., alias="content", description="Full text content of the file/document to store and index. Must be non-empty.")
    title: str | None = Field(None, alias="title", description="Optional human-readable title; defaults to the path when omitted.")
    source: str | None = Field(None, alias="source", description="Optional origin tag recorded with the note (e.g. a filename or URL); defaults to \"upload\".")
    sections: list[dict[str, Any]] | None = Field(None, alias="sections", description="Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.")


class MemoryUploadOutput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    ok: bool = Field(..., alias="ok", description="True when the document was stored and indexed; false on auth/scope error.")
    path: str | None = Field(None, alias="path", description="Vault-relative path the document was stored at.")
    indexed: float | None = Field(None, alias="indexed", description="Number of search chunks indexed for the content.")
    code: str | None = Field(None, alias="code", description="Machine-readable denial code when ok is false: quota_exceeded or free_cost_cap.")
    error: str | None = Field(None, alias="error", description="Human-readable failure reason when ok is false.")
    format: dict[str, Any] | None = Field(None, alias="format", description="How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.")
