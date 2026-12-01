from typing import Annotated, Any, Literal, Union
from typing_extensions import NotRequired, Required, TypedDict
from pydantic import BaseModel, ConfigDict, Field, TypeAdapter


ExportConnectedServiceDataInputBing = TypedDict('ExportConnectedServiceDataInputBing', {
    'siteUrls': NotRequired[Annotated[list[Annotated[str, Field(max_length=2048)]], Field(min_length=1, max_length=100)]],
    'reports': NotRequired[Annotated[list[Literal['search-performance', 'queries', 'pages', 'crawl', 'sitemaps']], Field(min_length=1, max_length=5)]],
})
ExportConnectedServiceDataInputBing.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputGoogleAnalytics = TypedDict('ExportConnectedServiceDataInputGoogleAnalytics', {
    'propertyIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=100)]],
    'dimensions': NotRequired[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(max_length=9)]],
    'metrics': NotRequired[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(min_length=1, max_length=10)]],
    'dimensionFilter': NotRequired[dict[str, Any]],
    'metricFilter': NotRequired[dict[str, Any]],
})
ExportConnectedServiceDataInputGoogleAnalytics.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputSlackFilter = TypedDict('ExportConnectedServiceDataInputSlackFilter', {
    'keyword': NotRequired[Annotated[str, Field(min_length=1, max_length=300)]],
    'mentionedUser': NotRequired[str],
})
ExportConnectedServiceDataInputSlackFilter.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputContinuationScopeBing = TypedDict('ExportConnectedServiceDataInputContinuationScopeBing', {
    'siteUrls': NotRequired[Annotated[list[Annotated[str, Field(max_length=2048)]], Field(min_length=1, max_length=100)]],
    'reports': NotRequired[Annotated[list[Literal['search-performance', 'queries', 'pages', 'crawl', 'sitemaps']], Field(min_length=1, max_length=5)]],
})
ExportConnectedServiceDataInputContinuationScopeBing.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputContinuationScopeGoogleAnalytics = TypedDict('ExportConnectedServiceDataInputContinuationScopeGoogleAnalytics', {
    'propertyIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=100)]],
    'dimensions': NotRequired[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(max_length=9)]],
    'metrics': NotRequired[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(min_length=1, max_length=10)]],
    'dimensionFilter': NotRequired[dict[str, Any]],
    'metricFilter': NotRequired[dict[str, Any]],
})
ExportConnectedServiceDataInputContinuationScopeGoogleAnalytics.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputContinuationScopeSlackSlackFilter = TypedDict('ExportConnectedServiceDataInputContinuationScopeSlackSlackFilter', {
    'keyword': NotRequired[Annotated[str, Field(min_length=1, max_length=300)]],
    'mentionedUser': NotRequired[str],
})
ExportConnectedServiceDataInputContinuationScopeSlackSlackFilter.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputContinuationScopeSlack = TypedDict('ExportConnectedServiceDataInputContinuationScopeSlack', {
    'channelId': NotRequired[str],
    'channelIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=50)]],
    'slackConversationTypes': NotRequired[Annotated[list[Literal['public_channel', 'private_channel', 'im', 'mpim']], Field(min_length=1, max_length=4)]],
    'includeThreads': Required[bool],
    'slackFilter': NotRequired[ExportConnectedServiceDataInputContinuationScopeSlackSlackFilter],
    'includeOlderThreads': NotRequired[bool],
})
ExportConnectedServiceDataInputContinuationScopeSlack.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputContinuationScope = TypedDict('ExportConnectedServiceDataInputContinuationScope', {
    'bing': NotRequired[ExportConnectedServiceDataInputContinuationScopeBing],
    'googleAnalytics': NotRequired[ExportConnectedServiceDataInputContinuationScopeGoogleAnalytics],
    'slack': NotRequired[ExportConnectedServiceDataInputContinuationScopeSlack],
})
ExportConnectedServiceDataInputContinuationScope.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


ExportConnectedServiceDataInputContinuation = TypedDict('ExportConnectedServiceDataInputContinuation', {
    'cursor': Required[str],
    'from': Required[str],
    'to': Required[str],
    'dataset': Required[Literal['emails', 'calendar_events', 'zoom_recordings', 'zoom_transcripts', 'slack_channel_messages', 'meta_ads_insights', 'search_console_performance', 'google_analytics_reports', 'bing_webmaster_reports', 'resend_data', 'resend_emails', 'resend_received_emails', 'resend_logs', 'resend_contacts', 'resend_broadcasts', 'resend_templates']],
    'scope': NotRequired[ExportConnectedServiceDataInputContinuationScope],
})
ExportConnectedServiceDataInputContinuation.__pydantic_config__ = ConfigDict(extra="allow", strict=False)


class ExportConnectedServiceDataInput(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow", strict=False)

    connection_id: Annotated[str, Field(min_length=1)] = Field(..., alias='connectionId', description='A tenant-owned connectionId from list_service_connections.')
    dataset: Union[Literal['auto', 'emails', 'calendar_events', 'zoom_recordings', 'zoom_transcripts', 'slack_channel_messages', 'meta_ads_insights', 'search_console_performance', 'google_analytics_reports', 'bing_webmaster_reports', 'resend_data', 'resend_emails', 'resend_received_emails', 'resend_logs', 'resend_contacts', 'resend_broadcasts', 'resend_templates'], None] = Field(None, alias='dataset', description='Dataset. Auto selects the provider default, including Slack messages when a conversation selection is supplied.')
    bing: Union[ExportConnectedServiceDataInputBing, None] = Field(None, alias='bing', description='Select Bing sites and reports. Omit to export all accessible sites.')
    google_analytics: Union[ExportConnectedServiceDataInputGoogleAnalytics, None] = Field(None, alias='googleAnalytics', description='GA4 aggregate report selection and filters.')
    channel_id: Union[Annotated[str, Field(min_length=2, max_length=100)], None] = Field(None, alias='channelId', description='One Slack conversation ID. The export never joins conversations.')
    channel_ids: Union[Annotated[list[Annotated[str, Field(min_length=2, max_length=100)]], Field(min_length=1, max_length=50)], None] = Field(None, alias='channelIds', description='Specific Slack conversation IDs.')
    slack_conversation_types: Union[Annotated[list[Literal['public_channel', 'private_channel', 'im', 'mpim']], Field(min_length=1, max_length=4)], None] = Field(None, alias='slackConversationTypes', description='Discover and export Slack types. im means DMs. mpim means group DMs. Use instead of IDs.')
    slack_filter: Union[ExportConnectedServiceDataInputSlackFilter, None] = Field(None, alias='slackFilter', description='Match literal keywords, exact @mentions, or both.')
    include_older_threads: Union[bool, None] = Field(None, alias='includeOlderThreads', description='Include new replies to older parents. Use slackNext for incremental exports.')
    include_threads: Union[bool, None] = Field(None, alias='includeThreads', description='Include Slack thread replies.')
    all_time: Union[bool, None] = Field(None, alias='allTime', description='Export all retained Slack history. Excludes from, lastDays and continuation.')
    last_days: Union[Annotated[int, Field(ge=1, le=90)], None] = Field(None, alias='lastDays', description='Days ending at to, or now. Defaults to 7. Use instead of from.')
    from_: Union[str, None] = Field(None, alias='from', description='Inclusive range start.')
    to: Union[str, None] = Field(None, alias='to', description='Exclusive range end. Defaults to now.')
    max_items: Union[Annotated[int, Field(ge=1, le=5000)], None] = Field(None, alias='maxItems', description='Maximum rows for this call.')
    delivery: Union[Literal['auto', 'artifact'], None] = Field(None, alias='delivery', description='Choose artifact to request a private JSONL download at any size.')
    continuation: Union[ExportConnectedServiceDataInputContinuation, None] = Field(None, alias='continuation', description='Pass the complete object returned by a partial export unchanged.')
    cursor: Union[str, None] = Field(None, alias='cursor', description='Legacy resume input. When used, also pass the exact original from, to, and dataset. Prefer continuation.')


ExportConnectedServiceDataOutputVariant1Range = TypedDict('ExportConnectedServiceDataOutputVariant1Range', {
    'from': Required[str],
    'to': Required[str],
})
ExportConnectedServiceDataOutputVariant1Range.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ScopeBing = TypedDict('ExportConnectedServiceDataOutputVariant1ScopeBing', {
    'siteUrls': NotRequired[Annotated[list[Annotated[str, Field(max_length=2048)]], Field(min_length=1, max_length=100)]],
    'reports': Required[Annotated[list[Literal['search-performance', 'queries', 'pages', 'crawl', 'sitemaps']], Field(min_length=1, max_length=5)]],
})
ExportConnectedServiceDataOutputVariant1ScopeBing.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ScopeGoogleAnalytics = TypedDict('ExportConnectedServiceDataOutputVariant1ScopeGoogleAnalytics', {
    'propertyIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=100)]],
    'dimensions': Required[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(max_length=9)]],
    'metrics': Required[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(min_length=1, max_length=10)]],
    'dimensionFilter': NotRequired[dict[str, Any]],
    'metricFilter': NotRequired[dict[str, Any]],
})
ExportConnectedServiceDataOutputVariant1ScopeGoogleAnalytics.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ScopeSlackSlackFilter = TypedDict('ExportConnectedServiceDataOutputVariant1ScopeSlackSlackFilter', {
    'keyword': NotRequired[Annotated[str, Field(min_length=1, max_length=300)]],
    'mentionedUser': NotRequired[str],
})
ExportConnectedServiceDataOutputVariant1ScopeSlackSlackFilter.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ScopeSlack = TypedDict('ExportConnectedServiceDataOutputVariant1ScopeSlack', {
    'channelId': NotRequired[str],
    'channelIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=50)]],
    'slackConversationTypes': NotRequired[Annotated[list[Literal['public_channel', 'private_channel', 'im', 'mpim']], Field(min_length=1, max_length=4)]],
    'includeThreads': Required[bool],
    'slackFilter': NotRequired[ExportConnectedServiceDataOutputVariant1ScopeSlackSlackFilter],
    'includeOlderThreads': NotRequired[bool],
})
ExportConnectedServiceDataOutputVariant1ScopeSlack.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1Scope = TypedDict('ExportConnectedServiceDataOutputVariant1Scope', {
    'bing': NotRequired[ExportConnectedServiceDataOutputVariant1ScopeBing],
    'googleAnalytics': NotRequired[ExportConnectedServiceDataOutputVariant1ScopeGoogleAnalytics],
    'slack': NotRequired[ExportConnectedServiceDataOutputVariant1ScopeSlack],
})
ExportConnectedServiceDataOutputVariant1Scope.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1Counts = TypedDict('ExportConnectedServiceDataOutputVariant1Counts', {
    'pages': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'listed': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'exported': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'failed': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'bytes': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
})
ExportConnectedServiceDataOutputVariant1Counts.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ArtifactReadbackArguments = TypedDict('ExportConnectedServiceDataOutputVariant1ArtifactReadbackArguments', {
    'artifactId': Required[str],
    'offset': Required[Literal[0]],
    'maxBytes': Required[Literal[20000]],
})
ExportConnectedServiceDataOutputVariant1ArtifactReadbackArguments.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ArtifactReadback = TypedDict('ExportConnectedServiceDataOutputVariant1ArtifactReadback', {
    'tool': Required[Literal['report_artifact_read']],
    'arguments': Required[ExportConnectedServiceDataOutputVariant1ArtifactReadbackArguments],
    'continuation': Required[str],
})
ExportConnectedServiceDataOutputVariant1ArtifactReadback.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1Artifact = TypedDict('ExportConnectedServiceDataOutputVariant1Artifact', {
    'artifactId': Required[str],
    'filename': Required[str],
    'contentType': Required[Literal['application/x-ndjson']],
    'bytes': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'sha256': Required[str],
    'expiresAt': Required[str],
    'downloadUrl': Required[Union[str, None]],
    'downloadUrlExpiresAt': Required[Union[str, None]],
    'readback': Required[ExportConnectedServiceDataOutputVariant1ArtifactReadback],
})
ExportConnectedServiceDataOutputVariant1Artifact.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeBing = TypedDict('ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeBing', {
    'siteUrls': NotRequired[Annotated[list[Annotated[str, Field(max_length=2048)]], Field(min_length=1, max_length=100)]],
    'reports': Required[Annotated[list[Literal['search-performance', 'queries', 'pages', 'crawl', 'sitemaps']], Field(min_length=1, max_length=5)]],
})
ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeBing.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeGoogleAnalytics = TypedDict('ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeGoogleAnalytics', {
    'propertyIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=100)]],
    'dimensions': Required[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(max_length=9)]],
    'metrics': Required[Annotated[list[Annotated[str, Field(min_length=1, max_length=200)]], Field(min_length=1, max_length=10)]],
    'dimensionFilter': NotRequired[dict[str, Any]],
    'metricFilter': NotRequired[dict[str, Any]],
})
ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeGoogleAnalytics.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlackSlackFilter = TypedDict('ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlackSlackFilter', {
    'keyword': NotRequired[Annotated[str, Field(min_length=1, max_length=300)]],
    'mentionedUser': NotRequired[str],
})
ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlackSlackFilter.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlack = TypedDict('ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlack', {
    'channelId': NotRequired[str],
    'channelIds': NotRequired[Annotated[list[str], Field(min_length=1, max_length=50)]],
    'slackConversationTypes': NotRequired[Annotated[list[Literal['public_channel', 'private_channel', 'im', 'mpim']], Field(min_length=1, max_length=4)]],
    'includeThreads': Required[bool],
    'slackFilter': NotRequired[ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlackSlackFilter],
    'includeOlderThreads': NotRequired[bool],
})
ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlack.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ContinuationVariant1Scope = TypedDict('ExportConnectedServiceDataOutputVariant1ContinuationVariant1Scope', {
    'bing': NotRequired[ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeBing],
    'googleAnalytics': NotRequired[ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeGoogleAnalytics],
    'slack': NotRequired[ExportConnectedServiceDataOutputVariant1ContinuationVariant1ScopeSlack],
})
ExportConnectedServiceDataOutputVariant1ContinuationVariant1Scope.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ContinuationVariant1 = TypedDict('ExportConnectedServiceDataOutputVariant1ContinuationVariant1', {
    'cursor': Required[str],
    'from': Required[str],
    'to': Required[str],
    'dataset': Required[Literal['emails', 'calendar_events', 'zoom_recordings', 'zoom_transcripts', 'slack_channel_messages', 'meta_ads_insights', 'search_console_performance', 'google_analytics_reports', 'bing_webmaster_reports', 'resend_data', 'resend_emails', 'resend_received_emails', 'resend_logs', 'resend_contacts', 'resend_broadcasts', 'resend_templates']],
    'scope': NotRequired[ExportConnectedServiceDataOutputVariant1ContinuationVariant1Scope],
})
ExportConnectedServiceDataOutputVariant1ContinuationVariant1.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1ZoomNext = TypedDict('ExportConnectedServiceDataOutputVariant1ZoomNext', {
    'from': Required[str],
    'dataset': Required[Literal['zoom_recordings', 'zoom_transcripts']],
})
ExportConnectedServiceDataOutputVariant1ZoomNext.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1SlackNextSlackFilter = TypedDict('ExportConnectedServiceDataOutputVariant1SlackNextSlackFilter', {
    'keyword': NotRequired[Annotated[str, Field(min_length=1, max_length=300)]],
    'mentionedUser': NotRequired[str],
})
ExportConnectedServiceDataOutputVariant1SlackNextSlackFilter.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant1SlackNext = TypedDict('ExportConnectedServiceDataOutputVariant1SlackNext', {
    'from': Required[str],
    'channelIds': NotRequired[list[str]],
    'slackConversationTypes': NotRequired[Annotated[list[Literal['public_channel', 'private_channel', 'im', 'mpim']], Field(min_length=1, max_length=4)]],
    'includeThreads': Required[bool],
    'includeOlderThreads': Required[bool],
    'slackFilter': NotRequired[ExportConnectedServiceDataOutputVariant1SlackNextSlackFilter],
})
ExportConnectedServiceDataOutputVariant1SlackNext.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


class ExportConnectedServiceDataOutputVariant1(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow", strict=True)

    ok: bool = Field(..., alias='ok', description='')
    export_id: Union[str, None] = Field(None, alias='exportId', description='')
    status: Union[Literal['complete', 'partial'], None] = Field(None, alias='status', description='')
    provider_config_key: Union[str, None] = Field(None, alias='providerConfigKey', description='')
    dataset: Union[Literal['emails', 'calendar_events', 'zoom_recordings', 'zoom_transcripts', 'slack_channel_messages', 'meta_ads_insights', 'search_console_performance', 'google_analytics_reports', 'bing_webmaster_reports', 'resend_data', 'resend_emails', 'resend_received_emails', 'resend_logs', 'resend_contacts', 'resend_broadcasts', 'resend_templates'], None] = Field(None, alias='dataset', description='')
    range: Union[ExportConnectedServiceDataOutputVariant1Range, None] = Field(None, alias='range', description='')
    scope: Union[ExportConnectedServiceDataOutputVariant1Scope, None] = Field(None, alias='scope', description='')
    counts: Union[ExportConnectedServiceDataOutputVariant1Counts, None] = Field(None, alias='counts', description='')
    complete: Union[bool, None] = Field(None, alias='complete', description='')
    records: Union[list[Any], None] = Field(None, alias='records', description='')
    preview: Union[list[Any], None] = Field(None, alias='preview', description='')
    artifact: Union[ExportConnectedServiceDataOutputVariant1Artifact, None] = Field(None, alias='artifact', description='')
    continuation: Union[Union[ExportConnectedServiceDataOutputVariant1ContinuationVariant1, None], None] = Field(None, alias='continuation', description='')
    zoom_next: Union[ExportConnectedServiceDataOutputVariant1ZoomNext, None] = Field(None, alias='zoomNext', description='')
    slack_next: Union[ExportConnectedServiceDataOutputVariant1SlackNext, None] = Field(None, alias='slackNext', description='Pass these fields with the same connectionId for the next incremental Slack export. Present only after the full window completes.')
    warnings: Union[list[str], None] = Field(None, alias='warnings', description='')
    untrusted_content: Union[bool, None] = Field(None, alias='untrustedContent', description='')
    error: Union[str, None] = Field(..., alias='error', description='')


ExportConnectedServiceDataOutputVariant2DeliveryArtifactsItem = TypedDict('ExportConnectedServiceDataOutputVariant2DeliveryArtifactsItem', {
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
ExportConnectedServiceDataOutputVariant2DeliveryArtifactsItem.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant2DeliveryAvailableExportsItem = TypedDict('ExportConnectedServiceDataOutputVariant2DeliveryAvailableExportsItem', {
    'artifactId': Required[str],
    'sourceArtifactId': Required[str],
    'filename': Required[Literal['result.md']],
    'contentType': Required[Literal['text/markdown; charset=utf-8']],
    'state': Required[Literal['on-demand']],
})
ExportConnectedServiceDataOutputVariant2DeliveryAvailableExportsItem.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant2DeliveryStorageFailureVariant1 = TypedDict('ExportConnectedServiceDataOutputVariant2DeliveryStorageFailureVariant1', {
    'artifactId': Required[Union[str, None]],
    'outcome': Required[Literal['unknown', 'bytes-stored-metadata-pending', 'failed']],
})
ExportConnectedServiceDataOutputVariant2DeliveryStorageFailureVariant1.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant2Delivery = TypedDict('ExportConnectedServiceDataOutputVariant2Delivery', {
    'mode': Required[Literal['artifact']],
    'status': Required[Literal['complete', 'partial', 'unavailable']],
    'retainedRepresentation': Required[Literal['formatted-tool-result']],
    'sourceIsError': Required[bool],
    'artifacts': Required[list[ExportConnectedServiceDataOutputVariant2DeliveryArtifactsItem]],
    'availableExports': NotRequired[list[ExportConnectedServiceDataOutputVariant2DeliveryAvailableExportsItem]],
    'downloadLinksOmitted': Required[bool],
    'scopeOmittedFields': Required[Annotated[int, Field(ge=0, le=9007199254740991)]],
    'storageFailure': Required[Union[ExportConnectedServiceDataOutputVariant2DeliveryStorageFailureVariant1, None]],
    'nextAction': Required[str],
})
ExportConnectedServiceDataOutputVariant2Delivery.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant2RecoveryOperation = TypedDict('ExportConnectedServiceDataOutputVariant2RecoveryOperation', {
    'runId': Required[Union[Annotated[str, Field(max_length=200)], None]],
    'idempotencyKey': Required[Annotated[str, Field(max_length=512)]],
    'state': Required[Annotated[str, Field(max_length=100)]],
})
ExportConnectedServiceDataOutputVariant2RecoveryOperation.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


ExportConnectedServiceDataOutputVariant2Recovery = TypedDict('ExportConnectedServiceDataOutputVariant2Recovery', {
    'idempotencyKey': NotRequired[Annotated[str, Field(max_length=512)]],
    'operationId': NotRequired[Annotated[str, Field(max_length=200)]],
    'runId': NotRequired[Annotated[str, Field(max_length=200)]],
    'jobId': NotRequired[Annotated[str, Field(max_length=200)]],
    'operation': NotRequired[ExportConnectedServiceDataOutputVariant2RecoveryOperation],
})
ExportConnectedServiceDataOutputVariant2Recovery.__pydantic_config__ = ConfigDict(extra="allow", strict=True)


class ExportConnectedServiceDataOutputVariant2(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow", strict=True)

    delivery: ExportConnectedServiceDataOutputVariant2Delivery = Field(..., alias='delivery', description='')
    preview: str = Field(..., alias='preview', description='')
    scope: dict[str, Union[str, Union[float, int], bool, None]] = Field(..., alias='scope', description='')
    recovery: ExportConnectedServiceDataOutputVariant2Recovery = Field(..., alias='recovery', description='')


# Union schema: validate external payloads with TypeAdapter(ExportConnectedServiceDataOutput).
ExportConnectedServiceDataOutput = Union[ExportConnectedServiceDataOutputVariant2, ExportConnectedServiceDataOutputVariant1]

_ExportConnectedServiceDataInputAdapter = TypeAdapter(ExportConnectedServiceDataInput)
_ExportConnectedServiceDataOutputAdapter = TypeAdapter(ExportConnectedServiceDataOutput)