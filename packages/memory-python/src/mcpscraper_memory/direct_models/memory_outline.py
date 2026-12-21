from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field


class MemoryOutlineInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    api_key: str | None = Field(None, alias="apiKey", description="Caller API key (Bearer secret). Optional when the MCP session is already authenticated; the server resolves auth from the session.")
    session_id: str | None = Field(None, alias="sessionId", description="Session identifier used to resolve the active vault and per-session state. Optional; defaults to the current MCP session.")
    vault: str | None = Field(None, alias="vault", description="Vault that holds the note. Optional; defaults to the session active vault, then the first vault the caller is entitled to.")
    path: str = Field(..., alias="path", description="Exact vault-relative path of the saved note to outline, e.g. library/interview-transcript.")
    sections: list[dict[str, Any]] = Field(..., alias="sections", description="Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.")


class MemoryOutlineOutput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    ok: bool = Field(..., alias="ok", description="True when the outline was stored and the note re-indexed; false on an auth/scope/lookup error.")
    vault: str | None = Field(None, alias="vault", description="The vault that holds the note (after defaulting).")
    path: str | None = Field(None, alias="path", description="Vault-relative path of the outlined note.")
    placed: float | None = Field(None, alias="placed", description="Number of sections entries placed in the note text.")
    not_placed: list[str] | None = Field(None, alias="notPlaced", description="Titles of entries whose startsWith text was not found after the previous entry.")
    chunks: float | None = Field(None, alias="chunks", description="Number of search chunks the note now has.")
    format: dict[str, Any] | None = Field(None, alias="format", description="How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.")
    error: str | None = Field(None, alias="error", description="Human-readable failure reason when ok is false.")
