from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field


class LibraryIngestInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    api_key: str | None = Field(None, alias="apiKey", description="Caller API key (Bearer secret). Optional when the MCP session is already authenticated; the server resolves auth from the session.")
    session_id: str | None = Field(None, alias="sessionId", description="Session identifier used to resolve the active vault and per-session state. Optional; defaults to the current MCP session.")
    vault: str | None = Field(None, alias="vault", description="Vault to deposit into. Optional and normally omitted: raw scrapes always default to Library. Override only for a deliberate nonstandard migration.")
    title: str = Field(..., alias="title", description="Short human-readable title for the item; used to build the stored path. Must be non-empty.")
    content: str = Field(..., alias="content", description="The full captured text (scrape, transcript or tool output) to store and index, unchanged. Do not summarize or reformat it; pass sections to outline it. Must be non-empty.")
    source: str = Field(..., alias="source", description="Provenance of the content, e.g. a URL or tool name. Must be non-empty.")
    captured_at: str | None = Field(None, alias="capturedAt", description="ISO-8601 capture timestamp. Defaults to now and seeds the storage path with title. Preserve this timestamp and title on retries; omitting it can create another note.")
    summary: str | None = Field(None, alias="summary", description="Retrieval-ready source summary. Optional; a provenance summary is generated when omitted.")
    tags: list[str] | None = Field(None, alias="tags", description="Reviewed canonical tags. Tags resolve against the account's existing vocabulary; new tags require a one-line description. When omitted, only deterministic source-provenance tags are recorded.")
    tag_descriptions: dict[str, Any] | None = Field(None, alias="tagDescriptions", description="One-line meaning for any supplied tag that is new to the account, keyed by tag.")
    related: list[str] | None = Field(None, alias="related", description="Reviewed same-vault Library note paths.")
    related_vault_notes: list[str] | None = Field(None, alias="relatedVaultNotes", description="Reviewed cross-vault references in Vault::path.md form.")
    sections: list[dict[str, Any]] | None = Field(None, alias="sections", description="Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.")


class LibraryIngestOutput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    ok: bool = Field(..., alias="ok", description="True when the item was stored; false on auth/scope error.")
    vault: str | None = Field(None, alias="vault", description="The vault the item was stored in (after defaulting).")
    note_id: str | None = Field(None, alias="noteId", description="Internal id of the created note.")
    path: str | None = Field(None, alias="path", description="Vault-relative path the item was stored at (under library/...).")
    indexed: float | None = Field(None, alias="indexed", description="Number of search chunks indexed (0 if embedding failed but the note still saved).")
    next_step: str | None = Field(None, alias="nextStep", description="Recommended extraction action after the raw Library source is safe.")
    code: str | None = Field(None, alias="code", description="Machine-readable denial code when ok is false: quota_exceeded or free_cost_cap.")
    error: str | None = Field(None, alias="error", description="Human-readable failure reason when ok is false.")
    format: dict[str, Any] | None = Field(None, alias="format", description="How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.")
