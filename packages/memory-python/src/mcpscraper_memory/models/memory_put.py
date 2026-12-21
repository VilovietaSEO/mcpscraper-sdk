from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field


class MemoryPutInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    api_key: str | None = Field(None, alias="apiKey", description="Caller API key (Bearer secret). Optional when the MCP session is already authenticated; the server resolves auth from the session.")
    session_id: str | None = Field(None, alias="sessionId", description="Session identifier used to resolve the active vault and per-session state. Optional; defaults to the current MCP session.")
    vault: str | None = Field(None, alias="vault", description="Vault to write to. Optional; defaults to the session active vault, then the first vault the caller is entitled to. Pick the vault whose job matches the content; use prepare-memory-write for the live vault contract or list-vaults for vault inventory rather than defaulting blindly — e.g. a lesson learned goes in Knowledge, the raw source it came from goes in Library, a broken feature goes in Issues, a named real-world initiative goes in Projects. Research People/Organizations and CRM People/Organizations require their specialized tools and are always rejected here. For Deals, Projects, Tasks, or Communication records, first use prepare-memory-write then memory-capture so relationships and approval state are validated.")
    path: str | None = Field(None, alias="path", description="Vault-relative note path to create or overwrite, e.g. projects/q3-plan. Writing an existing path replaces it. Required unless shareId is given.")
    share_id: str | None = Field(None, alias="shareId", description="Edit a note someone individually shared with you and you accepted (accept-share), by its shareId, instead of vault+path. Requires the share to grant edit permission, and baseRevision is mandatory (get the current revision first) since you are editing alongside the owner and possibly others.")
    title: str | None = Field(None, alias="title", description="Optional human-readable title; defaults are derived from the path when omitted.")
    content: str = Field(..., alias="content", description="The complete note body to store and index. Content is replace-all: for an edit, first read the current note, merge the requested change into its full body, and never pass only the changed fragment. Must be non-empty.")
    props: dict[str, Any] | None = Field(None, alias="props", description="Obsidian note primitives plus vault-specific template fields. On edits, supplied fields patch the stored props instead of replacing the whole object; pass an empty array to deliberately clear a link list. Type/domain/folder also steer routing when no vault is given.")
    base_revision: float | None = Field(None, alias="baseRevision", description="Revision from the current note read or prior successful write. Pass it with the complete merged body when editing: a mismatch rejects the write and returns the current note for reconciliation. Never replay the stale body unchanged. Required for edits through shareId; omission on owned notes permits last-write-wins.")
    tag_descriptions: dict[str, Any] | None = Field(None, alias="tagDescriptions", description="One-line meaning for any tag in props.tags that is new to the account, keyed by tag. Tags resolve against the account's existing vocabulary; new tags require a one-line description.")
    sections: list[dict[str, Any]] | None = Field(None, alias="sections", description="Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.")


class MemoryPutOutput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    ok: bool = Field(..., alias="ok", description="True when the note was stored; false on auth/scope error, empty content, or a revision conflict.")
    note: dict[str, Any] | None = Field(None, alias="note", description="The stored note metadata. Present when ok is true.")
    indexed: float | None = Field(None, alias="indexed", description="Number of search chunks indexed for the content (0 if embedding failed but the note still saved).")
    conflict: bool | None = Field(None, alias="conflict", description="True when baseRevision did not match the current revision: someone else changed the note first. No write happened.")
    current: dict[str, Any] | None = Field(None, alias="current", description="Present only when conflict is true: the note as it stands now, so the caller can reconcile and retry without another round trip.")
    code: str | None = Field(None, alias="code", description="Machine-readable denial code when ok is false: quota_exceeded, free_cost_cap, or revision_conflict.")
    error: str | None = Field(None, alias="error", description="Human-readable failure reason when ok is false.")
    format: dict[str, Any] | None = Field(None, alias="format", description="How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.")
