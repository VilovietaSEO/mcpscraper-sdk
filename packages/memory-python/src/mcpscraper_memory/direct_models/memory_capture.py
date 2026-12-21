from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field


class MemoryCaptureInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    api_key: str | None = Field(None, alias="apiKey", description="")
    session_id: str | None = Field(None, alias="sessionId", description="")
    vault: str = Field(..., alias="vault", description="")
    folder: str | None = Field(None, alias="folder", description="")
    path: str = Field(..., alias="path", description="")
    title: str = Field(..., alias="title", description="")
    content: str = Field(..., alias="content", description="")
    props: dict[str, Any] = Field(..., alias="props", description="")
    base_revision: float | None = Field(None, alias="baseRevision", description="")
    sections: list[dict[str, Any]] | None = Field(None, alias="sections", description="Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.")
    tag_decisions: list[dict[str, Any]] | None = Field(None, alias="tagDecisions", description="Required justification for any tag that does not already exist. Tags resolve against the account's existing vocabulary; new tags require a one-line description.")


class MemoryCaptureOutput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="forbid")

    ok: bool = Field(..., alias="ok", description="")
    valid: bool | None = Field(None, alias="valid", description="")
    errors: list[str] | None = Field(None, alias="errors", description="")
    warnings: list[str] | None = Field(None, alias="warnings", description="")
    tag_resolutions: list[dict[str, Any]] | None = Field(None, alias="tagResolutions", description="")
    note: dict[str, Any] | None = Field(None, alias="note", description="")
    indexed: float | None = Field(None, alias="indexed", description="")
    verified: dict[str, Any] | None = Field(None, alias="verified", description="")
    conflict: bool | None = Field(None, alias="conflict", description="")
    code: str | None = Field(None, alias="code", description="")
    error: str | None = Field(None, alias="error", description="")
    format: dict[str, Any] | None = Field(None, alias="format", description="How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.")
