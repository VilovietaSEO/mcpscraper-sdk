from typing import Annotated, Any, Literal, Union
from typing_extensions import NotRequired, Required, TypedDict
from pydantic import BaseModel, ConfigDict, Field, TypeAdapter


MemoryOutlineInputSectionsItem = TypedDict('MemoryOutlineInputSectionsItem', {
    'title': Required[Annotated[str, Field(min_length=3, max_length=80)]],
    'startsWith': Required[Annotated[str, Field(min_length=12, max_length=200)]],
})
MemoryOutlineInputSectionsItem.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


class MemoryOutlineInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow", strict=False)

    vault: Union[str, None] = Field(None, alias='vault', description='Vault that holds the note. Optional; defaults to the session active vault, then the first vault the caller is entitled to.')
    path: Annotated[str, Field(min_length=1)] = Field(..., alias='path', description='Exact vault-relative path of the saved note to outline, e.g. library/interview-transcript.')
    sections: Annotated[list[MemoryOutlineInputSectionsItem], Field(max_length=200)] = Field(..., alias='sections', description='Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.')


MemoryOutlineOutputVariant1FormatLongestUnstructured = TypedDict('MemoryOutlineOutputVariant1FormatLongestUnstructured', {
    'chars': Required[Union[float, int]],
    'under': Required[str],
})
MemoryOutlineOutputVariant1FormatLongestUnstructured.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant1FormatIssuesItem = TypedDict('MemoryOutlineOutputVariant1FormatIssuesItem', {
    'code': Required[str],
    'severity': Required[Literal['reject', 'fix', 'note']],
    'where': Required[str],
    'message': Required[str],
})
MemoryOutlineOutputVariant1FormatIssuesItem.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant1Format = TypedDict('MemoryOutlineOutputVariant1Format', {
    'chars': Required[Union[float, int]],
    'headings': Required[Union[float, int]],
    'outlineSections': Required[Union[float, int]],
    'autoParts': Required[Union[float, int]],
    'longestUnstructured': Required[MemoryOutlineOutputVariant1FormatLongestUnstructured],
    'issues': Required[list[MemoryOutlineOutputVariant1FormatIssuesItem]],
})
MemoryOutlineOutputVariant1Format.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


class MemoryOutlineOutputVariant1(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow", strict=True)

    ok: bool = Field(..., alias='ok', description='True when the outline was stored and the note re-indexed; false on an auth/scope/lookup error.')
    vault: Union[str, None] = Field(None, alias='vault', description='The vault that holds the note (after defaulting).')
    path: Union[str, None] = Field(None, alias='path', description='Vault-relative path of the outlined note.')
    placed: Union[Union[float, int], None] = Field(None, alias='placed', description='Number of sections entries placed in the note text.')
    not_placed: Union[list[str], None] = Field(None, alias='notPlaced', description='Titles of entries whose startsWith text was not found after the previous entry.')
    chunks: Union[Union[float, int], None] = Field(None, alias='chunks', description='Number of search chunks the note now has.')
    format: Union[MemoryOutlineOutputVariant1Format, None] = Field(None, alias='format', description="How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.")
    error: Union[str, None] = Field(None, alias='error', description='Human-readable failure reason when ok is false.')


MemoryOutlineOutputVariant2DeliveryArtifactsItem = TypedDict('MemoryOutlineOutputVariant2DeliveryArtifactsItem', {
    'artifactId': Required[str],
    'filename': Required[str],
    'contentType': Required[str],
    'bytes': Required[Union[float, int]],
    'sha256': Required[str],
    'expiresAt': Required[str],
    'capabilities': Required[list[str]],
    'downloadUrl': Required[Union[str, None]],
    'downloadUrlExpiresAt': Required[Union[str, None]],
    'downloadState': Required[Literal['available', 'local', 'unavailable']],
})
MemoryOutlineOutputVariant2DeliveryArtifactsItem.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant2DeliveryAvailableExportsItem = TypedDict('MemoryOutlineOutputVariant2DeliveryAvailableExportsItem', {
    'artifactId': Required[str],
    'sourceArtifactId': Required[str],
    'filename': Required[Literal['result.md']],
    'contentType': Required[Literal['text/markdown; charset=utf-8']],
    'state': Required[Literal['on-demand']],
})
MemoryOutlineOutputVariant2DeliveryAvailableExportsItem.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant2DeliveryStorageFailureVariant1 = TypedDict('MemoryOutlineOutputVariant2DeliveryStorageFailureVariant1', {
    'artifactId': Required[Union[str, None]],
    'outcome': Required[Literal['unknown', 'bytes-stored-metadata-pending', 'failed']],
})
MemoryOutlineOutputVariant2DeliveryStorageFailureVariant1.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant2Delivery = TypedDict('MemoryOutlineOutputVariant2Delivery', {
    'mode': Required[Literal['artifact']],
    'status': Required[Literal['complete', 'partial', 'unavailable']],
    'retainedRepresentation': Required[Literal['formatted-tool-result']],
    'sourceIsError': Required[bool],
    'artifacts': Required[list[MemoryOutlineOutputVariant2DeliveryArtifactsItem]],
    'availableExports': NotRequired[list[MemoryOutlineOutputVariant2DeliveryAvailableExportsItem]],
    'downloadLinksOmitted': Required[bool],
    'scopeOmittedFields': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'storageFailure': Required[Union[MemoryOutlineOutputVariant2DeliveryStorageFailureVariant1, None]],
    'nextAction': Required[str],
})
MemoryOutlineOutputVariant2Delivery.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant2RecoveryOperation = TypedDict('MemoryOutlineOutputVariant2RecoveryOperation', {
    'runId': Required[Union[Annotated[str, Field(max_length=200)], None]],
    'idempotencyKey': Required[Annotated[str, Field(max_length=512)]],
    'state': Required[Annotated[str, Field(max_length=100)]],
})
MemoryOutlineOutputVariant2RecoveryOperation.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


MemoryOutlineOutputVariant2Recovery = TypedDict('MemoryOutlineOutputVariant2Recovery', {
    'idempotencyKey': NotRequired[Annotated[str, Field(max_length=512)]],
    'operationId': NotRequired[Annotated[str, Field(max_length=200)]],
    'runId': NotRequired[Annotated[str, Field(max_length=200)]],
    'jobId': NotRequired[Annotated[str, Field(max_length=200)]],
    'operation': NotRequired[MemoryOutlineOutputVariant2RecoveryOperation],
})
MemoryOutlineOutputVariant2Recovery.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


class MemoryOutlineOutputVariant2(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow", strict=True)

    delivery: MemoryOutlineOutputVariant2Delivery = Field(..., alias='delivery', description='')
    preview: str = Field(..., alias='preview', description='')
    scope: dict[str, Union[str, Union[float, int], bool, None]] = Field(..., alias='scope', description='')
    recovery: MemoryOutlineOutputVariant2Recovery = Field(..., alias='recovery', description='')


# Union schema: validate external payloads with TypeAdapter(MemoryOutlineOutput).
MemoryOutlineOutput = Union[MemoryOutlineOutputVariant2, MemoryOutlineOutputVariant1]

_MemoryOutlineInputAdapter = TypeAdapter(MemoryOutlineInput)
_MemoryOutlineOutputAdapter = TypeAdapter(MemoryOutlineOutput)