# mcpscraper-memory-sdk

Official TypeScript/JavaScript clients for the unified MCP Scraper catalog. The direct
Memory manifest remains checked for runtime compatibility, but customer calls use the root MCP.

[Release history](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.59.1)

Both `MemoryClient` and `McpToolsClient` call `https://mcpscraper.dev/mcp` with the same MCP Scraper
API key. No product logic lives in this package.

## Install

```bash
npm install mcpscraper-memory-sdk
```

For the complete unified surface, use the same `McpToolsClient` exported by every SDK package:

```ts
import { McpToolsClient } from 'mcpscraper-memory-sdk'

const tools = new McpToolsClient({ apiKey: process.env.MCP_SCRAPER_API_KEY! })
await tools.browser.listSessions()
await tools.web.archiveRead({
  url: 'https://github.com/octocat/Hello-World/archive/refs/heads/master.zip',
})
await tools.memory.search({ query: 'q3 roadmap decisions' })
await tools.connections.exportConnectedServiceData({ connectionId: 'conn_123', lastDays: 7 })
```

The unified connection namespace includes permission-aware provider inventory and `meta_ads_insights` bulk exports for daily account, campaign, ad-set, and ad reporting, with large results delivered as private artifacts.

OAuth connect/reconnect and direct connected-service operations do not currently have an extra connection-operation debit beyond the required paid plan.

## Quickstart

```ts
import { MemoryClient, MemoryApiError } from 'mcpscraper-memory-sdk'

const client = new MemoryClient({ apiKey: process.env.MCP_SCRAPER_API_KEY! })

try {
  const results = await client.memory.search({ query: 'q3 roadmap decisions' })
  console.log(results.results)

  const note = await client.memory.get({ path: 'projects/q3-plan' })
  console.log(note)
} catch (err) {
  if (err instanceof MemoryApiError) {
    console.error('memory API error:', err.message, err.rpcCode, err.httpStatus)
  } else {
    throw err
  }
}
```

## Namespaces

`MemoryClient` preserves the established compatibility namespaces and maps them to public root tool
IDs. Research remains sourced knowledge; CRM remains actual relationships. External CRM providers
remain unavailable. Retired direct-key issue/scope methods fail explicitly. `McpToolsClient` contains
all unified tools.

Use `client.callToolResult(name, args)` when a tool can return native MCP image, audio, or resource content. It preserves the complete `content`, `structuredContent`, and `isError` result. The existing `callTool` method remains the convenient parsed JSON/text path.

The unified MCP client supports two-page PAA acquisition through
`client.other.harvestPaaStart({ pages: 2, ... })`. One page remains the default;
page two adds organic results when available and does not create another PAA
graph. Poll the returned job with `harvestPaaStatus` and treat pagination as
nullable for older saved jobs.

Every method's input/output types are generated from the live tool schemas (see `src/generated/`, produced by `npm run generate` at the repo root from `contracts/memory.tools.json`) — no hand-maintained duplicate types to drift out of sync.

## Getting an API key

Create or rotate the one MCP Scraper key at the account dashboard and expose it as
`MCP_SCRAPER_API_KEY`. Do not create a separate Memory key for new setup.

## Errors

All failures — HTTP-level, JSON-RPC-level, and MCP tool-level (`isError: true`) — surface as a single `MemoryApiError` with `httpStatus`, `rpcCode`, and `data`/`toolError` fields depending on where the failure occurred.

## See also

[Repo README](../../README.md) (multi-language examples with real sample output) · [`mcpscraper-sdk`](../scraper) (Node, also reaches these Memory tools via `client.memoryTools` using only a scraper key) · [`mcpscraper-memory-sdk` on PyPI](https://pypi.org/project/mcpscraper-memory-sdk/) · [`mcpscraper-cli`](../cli)

Durable PAA harvests should wait at least 20 seconds between status checks and honor a longer returned polling interval. Keep the same job ID and retry key while the original work is running.

Release changes: [SDK 0.55.1 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.55.1).

## Client attribution and full results

Clients accept `clientAttribution: { installChannel?, aiClient?, aiModel? }` and default to calling surface `sdk`. Set only known caller labels; unspecified labels stay unknown. `onResponse({ requestId, status })` receives per-response correlation without changing results, and errors keep their own `requestId`. These options also apply to `McpToolsClient` and `MemoryClient`; labels are reporting declarations, not authorization.

Large tool outputs may be delivery envelopes instead of inline domain values. Preserve `delivery`, `scope` and `recovery`, then use `tools.artifacts.describe`, `readRetained` (follow `nextOffset` to null), or `download` with the returned artifact ID. The legacy `artifacts.read` method remains the report reader. `callToolResult` preserves native content/resource links. Download URL expiry differs from artifact retention; renew a URL through `download` without rerunning acquisition. Use the returned capability for binary files.

Artifact delivery may include optional `delivery.availableExports` handles. Use the
export artifact ID with `artifact_download`, `artifact_read` or `artifact_describe`
to generate Markdown from retained JSON without repeating acquisition. The
[on-demand export example](https://github.com/VilovietaSEO/mcpscraper-sdk/blob/v0.55.0/examples/serp-on-demand-export.mjs)
shows the complete flow and preserves a retry key for uncertain search responses.

For page content, start `extract_site` directly; it discovers pages during extraction. Use `map_site_urls` when you need the URL inventory itself. See the [direct site-export example](https://github.com/VilovietaSEO/mcpscraper-sdk/blob/v0.55.1/examples/site-export-direct.mjs) for retry keys, status and complete page reads.

Release changes: [SDK 0.56.0 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.56.0).

## Reddit discovery and known threads

Use `reddit_trending` with `window:"year"` to discover past-year search candidates and
select relevant threads before collecting comments. Set `maxThreads` to bound the
number selected and `maxCommentsPerThread:20` for a per-thread capture limit.
Twenty is a request limit; inspect returned coverage because fewer accessible text
comments can produce a partial result. Publication dates are optional when unknown.

Pass a known Reddit thread URL directly to `reddit_thread` with `maxComments:20`;
it does not require a discovery call first. Trending returns ranked summaries and
questions; the thread tool returns full comment bodies. Preserve each operation's
retry key and exact inputs after an uncertain response.

The [past-year and direct-thread example](https://github.com/VilovietaSEO/mcpscraper-sdk/blob/v0.56.0/examples/reddit-past-year.mjs)
shows both paths.

## Saved Maps reviews

Server 0.100.1 improves Maps discovery, review text and list collection through the existing interfaces. Use the exact name and location returned by discovery. Read the saved run and its review pages before considering a new acquisition. An explicit resume uses a fresh browser and reopens the profile and reviews; it retains saved review IDs. A new resume key authorizes a separately billed attempt, while repeating that key reads the same run.

## Bug Reporting

Use `bug_reporting` to prepare a redacted draft from observed calls and errors. Review the returned report, then submit its exact `reportId` and `reviewToken` only when the user requests submission. Status returns the private receipt. The support team receives the report and verified account email. Drafts expire after one day; submitted reports after 365 days. See [the complete workflow](https://github.com/VilovietaSEO/mcpscraper-sdk/blob/v0.57.0/examples/bug-reporting.mjs) and [release history](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.57.0).

## Consistent hosted MCP protocol

This release targets MCP Scraper 1.15.0 with 466 tools. Calls use protocol `2026-07-28` with matching routing headers and the required protocol revision, client capabilities and client identity metadata. Poll the returned job/run ID through its dedicated status tool; MCP Task handles are no longer supported. Lead enrichment cancellation uses `lead_list_enrich_cancel`. Update the SDK packages together.

This unified client includes the Commons publication list and deletion tools and content-preserving article edits. See the [0.59.0 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.59.0) for subdomain selection, revisions, and merge/replacement behavior.

PAA job progress can include the optional `phase` and `observedAt` fields. They identify observed extraction work separately from worker renewal. Existing polling and request arguments remain compatible. See [the release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.59.1).

Read LinkedIn, X and Instagram profiles, posts, comments, followers, jobs, ads and searches through the new `linkedin` and `twitter` tool groups and 43 new `instagram` tools. See the [0.61.0 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.61.0) for the compatible package versions.

### Connect an existing form to CRM

Use `crm-form-preview` to validate a sample, `crm-form-create` to obtain a scoped submission URL, and `crm-form-status` to confirm a committed contact and activity after a test. `crm-form-revoke` disables future delivery. Keep the account API key out of form code. See [the setup guide](https://mcpscraper.dev/docs/xray/crm#connect-a-form) and [release 0.68.0](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.68.0).

## Bing reporting

Bing Webmaster Tools supports read-only reports and private cross-site exports. Select sites and report groups, preserve the returned continuation when resuming, and use authenticated artifact readback for saved files. Query and page coverage is provider-selected. See the [0.72.0 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.72.0).

### Outlook connections

This release targets MCP Scraper 1.22.0 and its 469-tool contract. Use the shared service-connection tools to read Outlook messages, download supported file attachments and export message bodies. Each connected mailbox includes its verified email. Mail changes require actions to be enabled for that account. Organization policies may require administrator consent. See the [Outlook guide](https://mcpscraper.dev/docs#outlook-mail) and [release changes](https://github.com/VilovietaSEO/mcpscraper-sdk/blob/v0.75.0/CHANGELOG.md).

Release notes for these connection bindings are in the [SDK changelog](https://github.com/VilovietaSEO/mcpscraper-sdk/blob/main/CHANGELOG.md#0750---2026-11-30--targets-mcp-scraper-1180).

For updated Vault search options and result types, see the [SDK 0.77.0 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.77.0).

### Google search pagination

Set `pages` to a number from 1 to 10 in `search_serp`. Each delivered page in a multi-page search costs 20 Credits. Check `serpCompleteness.pagination.capturedPages` for missing pages. [SDK 0.78.0 release notes](https://github.com/VilovietaSEO/mcpscraper-sdk/releases/tag/v0.78.0).
