# Changelog

All notable changes to `mcpscraper-sdk` and `mcpscraper-memory-sdk` are documented here. Each entry notes which product version(s) it was verified against.

## [Unreleased]

## [0.78.0] - 2026-12-21 — targets mcp-scraper 1.22.0

### Added

- Set `--pages 10` on `mcpscraper search` to request the first ten Google pages from the command line.

### Changed

- Pass `pages` from 1 to 10 to `search_serp` in Node, Python, and the CLI. The default remains one page. Multi-page searches cost 20 Credits per delivered page and return organic listings. Check `serpCompleteness.pagination.capturedPages` for gaps.
- Discover `memory-outline` and the folder and evidence options for `memory-search` in the refreshed unified catalog.

## [Memory Python 0.72.1] - 2026-12-08

### Fixed

- Send the hosted MCP protocol version from the documented Python `MemoryClient` so Vault searches and other Memory calls reach production.

## [0.77.0] - 2026-12-08 — targets mcp-scraper 1.20.0

### Added

- Use the Vault search depth option and read verified note passages, revisions, and recorded connections from the Node, Python, and CLI bindings.

### Changed

- Refresh the technical SEO audit description from MCP Scraper 1.19.2 alongside the Vault search contract.

## [0.76.1] - 2026-12-01 — targets mcp-scraper 1.19.1

### Changed

- Update Slack send and reply guidance in Node, Python, and CLI. An explicitly requested send on an action-enabled connection can omit confirmation. Thread replies use the parent timestamp, and mentions use verified Slack user IDs.

## [0.76.0] - 2026-12-01 — targets mcp-scraper 1.19.0

### Added

- Export Slack conversations by type and filter by exact user mention or keyword through the generated connected-data bindings.
- Refresh Node, Python and CLI bindings from the MCP Scraper 1.19.0 tool contract.

## [0.75.0] - 2026-11-30 — targets mcp-scraper 1.18.0

### Added

- Connected-service bindings recognize Business Profile metadata and provider read provenance. Connections remain unavailable pending Google approval and account consent.
- Refresh the Node, Python and CLI bindings from the server's complete tool contract.
- Node versions: scraper SDK 0.75.0, unified client 0.74.0, CLI 0.73.0. Python distributions: scraper 0.73.0 and unified client 0.70.0, distributed as release assets.

## [0.74.0] - 2026-11-25 — targets mcp-scraper 1.17.0

### Added

- Work with direct Outlook mail through the existing connection discovery, description, read, action and export methods. Each mailbox retains its verified email and separate action gate.
- Regenerate Node, Python, CLI and cURL contracts, including current connection capability blockers and Outlook calling guidance.
- Node versions: scraper SDK 0.74.0, unified client 0.73.0, CLI 0.72.0. Python distributions: scraper 0.72.0 and unified client 0.69.0, distributed as release assets.

## [0.73.0] - 2026-11-25 — targets mcp-scraper 1.16.0

### Added

- Read a full Gmail conversation in order, then save a verified unsent reply to an exact parent with the new typed tools. Both tools require an activated direct Gmail connection.
- Regenerate the Node, Python, CLI and cURL bindings for the new tool inputs and results.

## [0.72.0] - 2026-11-25 — targets mcp-scraper 1.15.0

### Changed

- The connection tool descriptor recognizes schemas defined by the provider, including the read-only Bing Webmaster Tools reports.
- Export Bing Webmaster Tools reports through the existing connected-data command. Select report types and sites, then resume an incomplete export with its cursor.
- Refresh the Node, Python and CLI bindings from the merged MCP Scraper 1.15.0 release, including compact Gmail message results and connection identity summaries already available on the server.

- Node package versions: scraper SDK 0.72.0, unified client 0.71.0 and CLI 0.70.0. Python bindings are regenerated from the same contract; this npm publication does not publish Python distributions.

## [0.71.0] - 2026-11-20 — targets mcp-scraper 1.14.0

### Added

- `maps_place_intel` accepts `includeMenu` (and `"menu"` in `include`) and returns `menu` and `menuStatus`: a restaurant or food business's menu as Google shows it, with sections, item names, prices and descriptions, highlighted dishes and who supplied it. The menu is not part of `include: ["all"]`, and not every profile has one.

### Changed

- The bundled description of `maps_place_intel` states that the full price applies when requested photos, services or a menu arrive. The description of `maps_place_resume` states that a follow-up attempt is charged only for what it adds, so a run never costs more in total than one complete pass.
- `maps_place_status` and `maps_place_resume` results carry the menu fields.
- Regenerate Node, Python, CLI and cURL bindings from the 1.14.0 catalog: 466 tools, three changed.
- Publish Node scraper 0.71.0, unified Node client 0.70.0, CLI 0.69.0, Python scraper 0.69.0 and unified Python client 0.66.0.

## [0.70.0] - 2026-11-19 — targets mcp-scraper 1.13.0

### Changed

- The bundled description of `maps_search` states the corrected price for `includeServices`, 5 Credits plus 200 Credits for each business whose profile is opened, and that the plain list is returned for the 5-Credit price when the profiles cannot be opened.
- Regenerate Node, Python, CLI and cURL bindings from the 1.13.0 catalog. The tool list, inputs and result shapes are unchanged at 466 tools.
- Publish Node scraper 0.70.0, unified Node client 0.69.0, CLI 0.68.0, Python scraper 0.68.0 and unified Python client 0.65.0.

## [0.69.0] - 2026-11-19 — targets mcp-scraper 1.12.0

### Changed

- The bundled descriptions of `maps_search` and `maps_place_intel` state their prices in full: a Maps search with `includeServices` costs 5 Credits plus 100 Credits for each business whose profile is opened, and a business lookup is charged the photo-and-services price only when at least one requested photo or service arrives.
- Regenerate Node, Python, CLI and cURL bindings from the 1.12.0 catalog. The tool list, inputs and result shapes are unchanged at 466 tools.
- Publish Node scraper 0.69.0, unified Node client 0.68.0, CLI 0.67.0, Python scraper 0.67.0 and unified Python client 0.64.0.

## [0.68.0] - 2026-11-18 — targets mcp-scraper 1.9.0

### Added

- Preview an existing form mapping, create a scoped CRM submission URL, verify committed contact and activity delivery, and revoke a connection through four new CRM form bindings.
- Include a runnable form-to-CRM setup example.

### Changed

- Regenerate Node, Python, CLI and cURL bindings from the 466-tool catalog and the 130-tool direct Memory contract.
- Publish Node scraper 0.68.0, unified Node client 0.67.0, CLI 0.66.0, Python scraper 0.66.0 and unified Python client 0.63.0.

## [0.67.0] - 2026-11-18 — targets mcp-scraper 1.8.1

### Added

- `create_ai_visibility_report` accepts `useSavedBrand` (default true) and returns `savedBrand`: a missing logo, colour and presenter are filled from the brand profile saved in the new Brand vault. Values passed in the call always win.

### Changed

- `get-vault-contract` names the Brand vault, a new default vault for the owner's own brand profile, guidelines, voice, messaging, positioning, ideal customer profile, buyer personas and logo files.
- The result types of the 27 CRM and research tools (`crm-*`, `research-*`) are simplified: a duplicated wrapper is removed and the alternatives are unchanged. Generated type names lose one level, for example `CrmDealUpsertOutputVariant1Variant1Record` becomes `CrmDealUpsertOutputVariant1Record`.
- Node, Python, CLI and cURL bindings are regenerated from the 1.8.1 tool contract (462 tools).

### Packages

- Node scraper 0.67.0, unified Node client 0.66.0, CLI 0.65.0, Python scraper 0.65.0 and unified Python client 0.62.0.

## [0.66.0] - 2026-11-18 — targets mcp-scraper 1.7.0

### Added

- `create_ai_visibility_report` renders AI answer tracking measures as a client-ready report page with charts (free); with `pdf` set to `a4` or `letter` it also returns a PDF file for 10 Credits, not charged if it fails.
- `ai_visibility_report_guide` explains how each measure is computed and returns a complete example input.

### Changed

- Node, Python, CLI and cURL bindings are regenerated from the 1.7.0 tool contract (462 tools).

### Packages

- Node scraper 0.66.0, unified Node client 0.65.0, CLI 0.64.0, Python scraper 0.64.0 and unified Python client 0.61.0.

## [0.65.0] - 2026-11-18 — targets mcp-scraper 1.6.0

### Added

- `query_fanout_workflow` accepts `competitor_domains` and returns `site_outcome` (cited, researched or absent for `first_party_domain`), `competitor_sites` and `commercial_sites_listed`.
- `query_fanout_workflow` results report `check_type` and `charged_credits`.

### Changed

- `query_fanout_workflow` has two flat prices when it opens its own browser: 20 Credits for a mention check (no profile) and 80 Credits for a full fan-out (with a saved profile); a failed run is not charged.
- `siteType` on fan-out sources has more values (Government, Education, Forum, Local/directory, Retailer, Competitor); the catch-all is now `Other` (was `Blog`).
- Node, Python, CLI and cURL bindings are regenerated from the 1.6.0 tool contract (460 tools).

### Packages

- Node scraper 0.65.0, unified Node client 0.64.0, CLI 0.63.0, Python scraper 0.63.0 and unified Python client 0.60.0.

## [0.64.0] - 2026-11-18 — targets mcp-scraper 1.5.0

### Added

- `rank_tracker_workflow` accepts `ai_answers` in `trackingModes`, with new inputs `prompts`, `assistants` and `runsPerPrompt`, to plan tracking of brand mentions in ChatGPT, Gemini and Claude answers. Its result gains `assistants` and `runsPerPrompt`.

### Changed

- Node, Python, CLI and cURL bindings are regenerated from the 1.5.0 tool contract (460 tools).

### Packages

- Node scraper 0.64.0, unified Node client 0.63.0, CLI 0.62.0, Python scraper 0.62.0 and unified Python client 0.59.0.

## [0.63.0] - 2026-11-18 — targets mcp-scraper 1.4.0

### Added

- `query_fanout_workflow` returns `answer_text`, the text of the answer the assistant gave.
- `query_fanout_workflow` accepts `brands` (up to 25 names); each comes back in `brand_mentions` with whether the answer mentions it, how often, where it first appears and its order among the names passed.

### Changed

- Node, Python, CLI and cURL bindings are regenerated from the 1.4.0 tool contract (460 tools).

### Packages

- Node scraper 0.63.0, unified Node client 0.62.0, CLI 0.61.0, Python scraper 0.61.0 and unified Python client 0.58.0.

## [0.62.2] - 2026-11-18 — targets mcp-scraper 1.3.0

### Added

- `query_fanout_workflow` accepts `platform: "gemini"`: the hosted tool asks Gemini with no sign-in and returns the pages it searched and cited. The result's `platform` can now be `Gemini`.

### Changed

- Node, Python, CLI and cURL bindings are regenerated from the 1.3.0 tool contract (460 tools).

### Packages

- Node scraper 0.62.2, unified Node client 0.61.2, CLI 0.60.2, Python scraper 0.60.2 and unified Python client 0.57.2.

## [0.62.1] - 2026-11-17 — targets mcp-scraper 1.2.0

### Added

- `query_fanout_workflow` results carry two more lists: `product_lookups`, the products the assistant looked up to show as product cards, and `image_queries`, the picture searches it ran. They are kept apart from the web searches in `queries`.

### Changed

- `query_fanout_workflow` waits up to 150 seconds for an answer by default (was 90); the wait ends as soon as the answer ends.
- Node, Python, CLI and cURL bindings are regenerated from the 1.2.0 tool contract (460 tools).

### Packages

- Node scraper 0.62.1, unified Node client 0.61.1, CLI 0.60.1, Python scraper 0.60.1 and unified Python client 0.57.1.

## [0.62.0] - 2026-11-17 — targets mcp-scraper 1.1.0

### Added

- `news_search` (`newsSearch` in the search group): search Google News by keyword and get recent articles with headline, source, link, exact publish time, and usually a snippet and image. Inputs: `query`, `timeframe` (for example `2h`, `7d`, `6m`), `gl`, `hl`, `location`, `limit`. 20 Credits per search.
- `query_fanout_workflow` accepts only a `prompt`: the hosted tool opens its own browser on ChatGPT, asks, captures and closes it, with no sign-in. New inputs `platform` and `profile`; the result can carry `browser_closed`.

### Changed

- `query_fanout_workflow`: `session_id` is now optional. Code that passes it keeps working.
- Node, Python, CLI and cURL bindings are regenerated from the 1.1.0 tool contract (460 tools).

### Packages

- Node scraper 0.62.0, unified Node client 0.61.0, CLI 0.60.0, Python scraper 0.60.0 and unified Python client 0.57.0.

## [0.61.9] - 2026-11-16 — targets mcp-scraper 1.0.0

### Changed

- A People Also Ask harvest costs a 500 Credit base plus 35 Credits per question returned; it was 600 plus 10. The tool descriptions, the REST description and the READMEs state the new price. The READMEs had still stated an older 400 Credit base.
- Finished job results are kept for 14 days; the status calls then report that the result is no longer kept.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 1.0.0 tool contract.

### Packages

- Node scraper 0.61.9, unified Node client 0.60.9, CLI 0.59.9, Python scraper 0.59.9 and unified Python client 0.56.9.

## [0.61.8] - 2026-11-16 — targets mcp-scraper 0.116.0

### Added

- Large sites are collected in parts. `extract_site` and `audit_site` (REST `POST /extract-site`) accept `continueJobId`. One background call collects up to 1,000 pages or about eight minutes of crawling; `check_site_export` (REST `GET /extract-site/status/{id}`) reports `continuation` with the pages known to remain and the job to continue from. Pages already collected are skipped and each part is charged separately.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.116.0 tool contract.

### Packages

- Node scraper 0.61.8, unified Node client 0.60.8, CLI 0.59.8, Python scraper 0.59.8 and unified Python client 0.56.8.

## [0.61.7] - 2026-11-16 — targets mcp-scraper 0.115.0

### Changed

- A Reddit batch result (`reddit_trending`, REST `POST /reddit/trending`) can include `unopenedUrls`: threads the call did not open before its time limit of about 150 seconds. They are not charged. Fetch them with another approve call or a single thread read. The tool description states the limit.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.115.0 tool contract.

### Packages

- Node scraper 0.61.7, unified Node client 0.60.7, CLI 0.59.7, Python scraper 0.59.7 and unified Python client 0.56.7.

## [0.61.6] - 2026-11-15 — targets mcp-scraper 0.113.0

### Changed

- A Maps place lookup that requests photos or services costs 600 Credits plus 1 Credit per saved review, up from 450. A profile lookup without photos or services stays at 60 Credits plus reviews.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.113.0 tool contract.

### Packages

- Node scraper 0.61.6, unified Node client 0.60.6, CLI 0.59.6, Python scraper 0.59.6 and unified Python client 0.56.6.

## [0.61.5] - 2026-11-15 — targets mcp-scraper 0.112.0

### Changed

- A Maps place lookup that requests photos or services costs 450 Credits plus 1 Credit per saved review. A profile lookup without photos or services stays at 60 Credits plus reviews.
- The REST YouTube transcript result reports `method: "audio-transcription"` when the audio was transcribed. The value was `audio-whisper`; code that compares this field needs the new value.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.112.0 tool contract.

### Packages

- Node scraper 0.61.5, unified Node client 0.60.5, CLI 0.59.5, Python scraper 0.59.5 and unified Python client 0.56.5.

## [0.61.4] - 2026-11-15 — targets mcp-scraper 0.111.0

### Changed

- The People Also Ask base is 600 Credits per harvest, up from 450. Each returned question stays 10 Credits, and a harvest that fails is refunded in full.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.111.0 tool contract.

### Packages

- Node scraper 0.61.4, unified Node client 0.60.4, CLI 0.59.4, Python scraper 0.59.4 and unified Python client 0.56.4.

## [0.61.3] - 2026-11-15 — targets mcp-scraper 0.110.0

### Changed

- A one-page full `search_serp` costs 45 Credits, up from 35. A full search whose page features cannot be collected is charged as a light search. Light, date-filtered and two-page searches keep their prices.
- A full search can return its organic results first. The result then carries `featureCompletion` with status `pending` and `readyAfterSeconds`; call `search_serp_status` with the returned `jobId` after that time for the complete result, at no charge. `featureCompletion` is `complete` once the features are in, or `unavailable` when they could not be collected.
- The READMEs state the date-filtered search price as 150 Credits; they still said 35.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.110.0 tool contract.

### Packages

- Node scraper 0.61.3, unified Node client 0.60.3, CLI 0.59.3, Python scraper 0.59.3 and unified Python client 0.56.3.

## [0.61.2] - 2026-11-14 — targets mcp-scraper 0.109.1

### Changed

- `search_serp` in full mode returns in about six seconds by default. `linkResolution` no longer has a fixed default: omit it and a one-page full search is delivered as soon as results are captured, with any links Google still wraps marked pending; `search_serp_status` returns their destinations within about a minute. Pass `linkResolution: complete` to wait for every link as before.
- No method was added or removed. Node, Python, CLI and cURL bindings are regenerated from the 0.109.1 tool contract.

### Packages

- Node scraper 0.61.2, unified Node client 0.60.2, CLI 0.59.2, Python scraper 0.59.2 and unified Python client 0.56.2.

## [0.61.1] - 2026-11-14 — targets mcp-scraper 0.107.0

### Changed

- Carry the updated prices in tool descriptions: a date-filtered `search_serp` call (`recency`) costs 150 Credits and the `harvest_paa` base is 450 Credits.
- Data-tool descriptions in the `zillow`, `amazon`, `linkedin`, `twitter` and `instagram` groups state the typical and largest charge. Their prices are unchanged.
- No method, argument or result type changed. Node, Python, CLI and cURL bindings are regenerated from the 0.107.0 tool contract.

### Packages

- Node scraper 0.61.1, unified Node client 0.60.1, CLI 0.59.1, Python scraper 0.59.1 and unified Python client 0.56.1.

## [0.61.0] - 2026-11-14 — targets mcp-scraper 0.106.1

### Added

- Add the `linkedin` tool group with 36 tools: profiles, companies, posts, comments and reactions, jobs, groups, articles, the ad library, and people, company, post and service searches.
- Add the `twitter` tool group with 16 tools for X: posts, threads, replies, profiles, followers and following, search, user search, communities, trends, articles and video transcripts.
- Add 43 tools to the `instagram` group: profiles, posts, reels, comments, likers, stories and highlights, hashtags, locations, audio, followers and following, searches and transcripts. The profile lookup is `profileDetails`.
- Data tool results carry an optional `meta` object with paging values such as `nextCursor`; pass it back as `cursor` to read the next page. This applies to the `zillow` and `amazon` groups as well.
- Node, Python, CLI and cURL bindings include all 95 tools. The usual and maximum Credits are stated in each tool's description.

### Packages

- Node scraper 0.61.0, unified Node client 0.60.0, CLI 0.59.0, Python scraper 0.59.0 and unified Python client 0.56.0.

## [0.60.0] - 2026-11-14 — targets mcp-scraper 0.105.0

### Added

- Add the `zillow` tool group: `search` (listings for sale, for rent or sold, with filters), `property` (full details for one listing) and `agent` (one agent profile).
- Add the `amazon` tool group: `search`, `product`, `productsByAsin`, `reviews`, `offers`, `bestsellers`, `deals`, `seller` and `sellerProducts`.
- Node, Python, CLI and cURL bindings include the twelve tools. The usual and maximum Credits are stated in each tool's description.

### Packages

- Node scraper 0.60.0, unified Node client 0.59.0, CLI 0.58.0, Python scraper 0.58.0 and unified Python client 0.55.0.

## [0.59.5] - 2026-11-13 — targets mcp-scraper 0.104.1

### Added

- Add the optional `linkResolution` input to Search and to starting a People Also Ask harvest. `deferred` returns results before wrapped Google links are resolved; reading the same search or harvest again supplies the destination URLs at no charge. Node, Python, CLI and cURL bindings include the input and the pending-link result fields. Existing calls are unchanged because the default still waits for destination URLs.

### Packages

- Node scraper 0.59.5, unified Node client 0.58.5, CLI 0.57.4, Python scraper 0.57.5 and unified Python client 0.54.5.

## [0.59.4] - 2026-11-11 — targets mcp-scraper 0.103.12

### Added

- Preview Reddit Trends URLs, fetch only the approved URLs, or auto-approve in one call. Node, Python and CLI bindings include the approval inputs and review result.

### Packages

- Node scraper 0.59.4, unified Node client 0.58.4, CLI 0.57.3, Python scraper 0.57.4 and unified Python client 0.54.4.

## [0.59.3] - 2026-11-10 — targets mcp-scraper 0.103.11

### Fixed

- Regenerate the Reddit bindings for all-time discovery, verified post or comment activity, and comment timestamps. Dated link-only requests now verify and bill for delivered threads.

### Packages

- Node scraper 0.59.3, unified Node client 0.58.3, CLI 0.57.2, Python scraper 0.57.3 and unified Python client 0.54.3.

## [0.59.2] - 2026-11-10 — targets mcp-scraper 0.103.10

### Added

- Request a 14-day window for Reddit trending and read publication dates and captured comment text in the same response. The generated Node, Python and CLI contracts also expose whether delivery fell short and whether discovery was refunded.

### Packages

- Node scraper 0.59.2, unified Node client 0.58.2, CLI 0.57.1, Python scraper 0.57.2 and unified Python client 0.54.2.

## [0.59.1] - 2026-11-04 — targets mcp-scraper 0.103.1

### Fixed

- Type optional PAA job progress `phase` and `observedAt` in the unified Node and both Python clients, generated from the complete server output contract. Existing request, polling and legacy-response compatibility remain unchanged.
- Raise the primary Node SDK's minimum unified-client dependency so upgrades receive the updated progress types. Release Node scraper 0.59.1, unified Node client 0.58.1, Python scraper 0.57.1 and unified Python client 0.54.1. The unchanged CLI 0.57.0 remains compatible.

## [0.59.0] - 2026-11-03 — targets mcp-scraper 0.103.0

### Added

- Typed publication listing and article/publication deletion in Node, Python, CLI, and cURL, generated from the complete 352-tool server contract.

### Changed

- Support multiple publication subdomains, authenticated owner source reads, content-preserving edits, and explicit full replacement. Use edition revisions for article changes and publication revisions for full deletion; preserve retry keys for exact retries.
- Release Node scraper 0.59.0, unified Node client 0.58.0, CLI 0.57.0, Python scraper 0.57.0, and unified Python client 0.54.0. Both unified clients embed the full publication contract.

## [0.58.1] - 2026-10-23 — targets mcp-scraper 0.102.1

### Fixed

- Include the required client capabilities and identity alongside the protocol revision in Node, Python, CLI and cURL requests. The 0.58.0 SDK release sent an incomplete envelope and must be upgraded.
- Release Node scraper 0.58.1, unified Node client 0.57.1, CLI 0.56.1, Python scraper 0.56.1 and unified Python client 0.53.1.


## [0.58.0] - 2026-10-23 — targets mcp-scraper 0.102.0

### Changed

- Use protocol `2026-07-28` consistently in Node, Python, CLI and cURL calls, including matching named routing and request metadata. Upgrade the SDKs with the strict hosted MCP release.
- Replace MCP Task handle workflows with returned job/run IDs and dedicated status tools. Regenerate all 349 tool bindings and add `lead_list_enrich_cancel`.

### Packages

- Node scraper 0.58.0, unified Node client 0.57.0, CLI 0.56.0, Python scraper 0.56.0 and unified Python client 0.53.0.


## [0.57.0] - 2026-10-22 — targets mcp-scraper 0.101.0

### Added

- Use Bug Reporting from Node, Python and the CLI to prepare a redacted record of calls and errors, review it and submit it to private support at the user’s request. Generated inputs, responses, descriptions and REST models share the server contract.

### Changed

- Node scraper 0.57.0, unified Node client 0.56.0, CLI 0.55.0, Python scraper 0.55.0 and unified Python client 0.52.0 include the new support workflow. Existing tool calls remain compatible.

## [0.56.1] - 2026-10-21 — targets mcp-scraper 0.100.2

### Fixed

- Decode streamed MCP responses as UTF-8 and preserve non-ASCII review text, joining complete event data without treating Unicode text as protocol line breaks.
- Retain the JSON-RPC response when progress notifications follow it, and accept multiline event data and CR/LF framing.

### Changed

- Python scraper 0.54.1 and Python Memory 0.51.1. Node scraper 0.56.0, Node Memory 0.55.0 and CLI 0.54.0 remain unchanged.

## [0.56.0] - 2026-10-21 — targets mcp-scraper 0.100.2

### Added

- Accept the past-year Reddit discovery window in Node, Python and CLI inputs. Optional thread publication dates and captured/requested comment counts make result coverage explicit.

### Changed

- Align Reddit guidance across generated clients: known thread links open directly, while topic discovery selects relevant search candidates before collecting their comments.
- Node scraper 0.56.0, Node Memory 0.55.0, CLI 0.54.0, Python scraper 0.54.0 and Python Memory 0.51.0. Update the Node dependencies together to receive the new Reddit contract.

### Fixed

- Refresh all 347 public tool contracts and generated Node, Python and CLI bindings against server 0.100.2, including connected-export arguments and optional result metadata.
- Keep Maps discovery, saved review pagination and explicit partial-run recovery available through the existing client interfaces. The hosted server verifies the selected location and handles review-list expansion and infinite scrolling.

## [0.55.1] - 2026-10-17 — targets mcp-scraper 0.99.1

### Fixed

- Correct generated Node, Python and CLI site-mapping guidance: start `extract_site` directly when page content is needed. Use `map_site_urls` when the URL inventory itself is the requested result, so extraction does not require a separate preliminary crawl.
- Add a direct site-export example with a stable retry key and the existing status and page readers.
- Exclude repository metadata from Python source distributions while keeping the complete public clients and models.

### Changed

- Node Memory 0.54.1, CLI 0.53.1, Python scraper 0.53.1 and Python Memory 0.50.1. Tool names, inputs and method bindings remain compatible.
- Node scraper remains 0.55.0 and accepts Node Memory 0.54.1 through its existing dependency range. Existing lockfiles must update `mcpscraper-memory-sdk` to receive the corrected generated guidance.

## [0.55.0] - 2026-10-16 — targets mcp-scraper 0.99.0

### Added

- Type optional on-demand Markdown export handles in artifact delivery across unified and direct Memory Node and Python clients. Use the export artifact ID with the existing artifact readers or download method to generate the requested format without repeating acquisition.

### Fixed

- Align generated Node, Python and CLI Search guidance with the current server: date filters and saved search identities require one page, while unfiltered searches can request two pages. Update examples to use valid combinations.
- Refresh the generated catalog and curated REST documentation together while retaining the 347 tool names, input types, recovery identifiers and artifact readers.

### Changed

- Node scraper 0.55.0, Node Memory 0.54.0, CLI 0.53.0, Python scraper 0.53.0 and Python Memory 0.50.0.

## [0.54.1] - 2026-10-15 — targets mcp-scraper 0.97.1

### Fixed

- Remove upstream identity, session and service-diagnostic fields from generated Maps and job models and CLI discovery.
- Regenerate Node, Python and REST contracts from the current server. Existing job identifiers, status and credit-settlement fields remain available.

### Changed

- Node scraper 0.54.1, Node Memory 0.53.1, CLI 0.52.1, Python scraper 0.52.1 and Python Memory 0.49.1.

## [0.54.0] - 2026-10-13 — targets mcp-scraper 0.97.0

### Removed

- **Breaking:** Remove user scheduling, scheduled-result and automatic optimization methods from Node, Python and CLI discovery. Workflow recurrence REST methods and the `WorkflowSchedule` schema are removed. Run supported workflows explicitly and use their existing status and artifact readers.
- Remove recurring rank-check inputs and scheduling-only guidance from generated contracts and examples.

### Changed

- **Migration:** Generic artifact-template methods move from `client.schedule` to `client.artifacts`, and from `client.memoryTools.schedule` to `client.memoryTools.artifacts`. Python uses the same `artifacts` namespace. Template tool names, saved template identifiers and versions remain unchanged.
- Generate the 347-tool MCP Scraper catalog and 126-tool Memory contract. Retain manual Memory, Research, CRM, video, connections and workflow clients, complete artifact delivery, client attribution, retry keys and the 20-second minimum PAA status interval.
- Refresh retained Memory convenience schemas from the registered server contract and prune withdrawn methods and models during generation, so client regeneration cannot restore the retired feature.

Published and verified Node scraper 0.54.0, Node Memory 0.53.0, CLI 0.52.0, Python scraper 0.52.0 and Python Memory 0.49.0. Fresh registry installs, Node ESM/CommonJS and Python imports, NPX launch, authenticated SDK reads, and all seven registry/GitHub archive hashes and confidentiality checks passed.

Verified against MCP Scraper 0.97.0 and native Memory 2.0.2, which preserves the released Memory 2.0.0 contract with 126 tools. Saved request attribution was verified for an eligible workflow read as SDK/npm/Codex; client-version persistence remains unavailable in the existing reporting schema. The [publication record](docs/releases/v0.54.0-publication.json) identifies the immutable package source; this documentation follow-up does not change published artifacts.

## [0.53.1] - 2026-10-13 — targets mcp-scraper 0.96.1

### Fixed

- Use the server's 20-second minimum polling guidance for durable PAA harvests across Node, Python and CLI catalogs, so clients can wait for ongoing work without excessive status checks.
- Preserve available source titles, source names and display links in initial SERP PAA previews. Complete answers remain available through PAA harvest results and retained artifacts.

Verified against MCP Scraper 0.96.1 with 367 unified tools. Package versions are Node scraper 0.53.1, Node Memory 0.52.1, CLI 0.51.1, Python scraper 0.51.1 and Python Memory 0.48.1. Polling guidance does not imply a fixed harvest completion time.

## [0.53.0] - 2026-10-12 — targets mcp-scraper 0.96.0

### Added

- Send explicit client surface, installation channel and AI client/model labels from Node, Python and CLI requests for customer reporting. Keep the server request ID with each response callback and API error, including overlapping calls; observer failures cannot replace a received result.
- Generate the updated 367-tool server catalog and retained artifact describe, text-read and download methods. Preserve the existing report-artifact read binding and complete MCP content and resource links.
- Select the server endpoint and client labels in the CLI, and use `--raw-result` to retain the MCP envelope, metadata and resource links without changing existing parsed JSON output. Inline binary content is saved to local files.

### Changed

- Represent inline and artifact alternatives as generated Python output unions. Client methods return the selected model; callers validating payloads directly should use `pydantic.TypeAdapter(Output)` instead of `Output.model_validate(...)`.
- Include artifact delivery in Memory convenience output types while preserving method names and inputs. Check `delivery.mode` before accessing inline result fields, then read or download the complete retained content.

### Fixed

- SERP Intelligence responses preserve typed answers, source links and page content while excluding private transport diagnostics and raw provider payloads.
- Keep complete Research and CRM tool descriptions, correct field, cost, retry and write guidance, and remove authentication arguments from unified CRM work search across generated Node, Python and CLI catalogs.
- Accept complete artifact delivery envelopes in Python methods and Memory convenience clients. Preserve explicit null inputs, nullable output fields and numeric values without requiring a newer Pydantic minimum.
- Retain safe recovery identifiers and caller retry keys after uncertain outcomes so clients can inspect or resume existing paid work. Support streamed Memory responses without dropping result content, and attach request IDs to malformed-response errors without repeating the call.

Verified against MCP Scraper 0.96.0 with 367 unified tools and Memory 1.23.1 with 146 direct tools. Package versions are Node scraper 0.53.0, Node Memory 0.52.0, CLI 0.51.0, Python scraper 0.51.0 and Python Memory 0.48.0. Saved client attribution requires server request capture to be enabled.

## [0.52.0] - 2026-09-29 — targets mcp-scraper 0.95.2

### Added

- Generate the public REST OpenAPI document, Node types, and Python models from one versioned server artifact for Maps search and directory jobs. Verify the source digest and generated-file drift before release.

### Fixed

- Align REST directory types and Node/Python clients with durable jobs, status polling, retry keys, and billing results. Pass caller retry keys through both Maps search clients. Type nullable Maps website and profile status fields and document selective place hydration, local-pack mode, artifact availability, and retry versus billing semantics. Restore the public-contract check against the current Search tool wording.

### Changed

- Release Node scraper 0.52.0, CLI 0.50.1, and Python scraper 0.50.0 from the same server-owned REST source. Memory SDK versions remain unchanged because regeneration produced identical client files.

## [0.51.0] - 2026-09-25 — targets mcp-scraper 0.95.0

### Changed

- Generate Node, Python, CLI, and cURL Search contracts from MCP Scraper 0.95.0. `search_serp` accepts `week` or `month` for date-filtered organic results; filtered searches cost 35 Credits per delivered page and follow Google's pagination when two pages are requested. Unfiltered searches keep their normal provider priority and use the browser only as the final backup.
- Publish the updated Node scraper and Memory SDKs as 0.51.0, CLI as 0.50.0, Python scraper SDK as 0.49.0, and Python Memory SDK as 0.47.0. Callers who passed `day` or `year` to ordinary Search should use `week` or `month`.

## [0.50.1] - 2026-09-25 — targets mcp-scraper 0.94.1

### Changed

- Raise the generated Maps place review request maximum from 500 to 1,000 in Node, Python, CLI, and the REST contract. A 1,000-review declaration has a 1,060-Credit maximum hold; completed runs settle on unique reviews actually saved.
- Release Node scraper and Memory SDKs 0.50.1, CLI 0.49.1, Python scraper 0.48.1, and Python Memory SDK 0.46.1 with the 364-tool MCP Scraper 0.94.1 contract.

## [0.50.0] - 2026-09-25 — targets mcp-scraper 0.94.0

### Added

- Expose recoverable Google Maps place runs in the generated Node, Python, CLI, and cURL contracts. New status and resume methods read saved profile fields, reviews, and image references, while `include: ['all']` requests every supported field group.
- Add a bounded Maps example that polls the original run and makes another paid attempt only when resume is explicitly enabled.

### Changed

- Release Node scraper and Memory SDKs 0.50.0, CLI 0.49.0, Python scraper 0.48.0, and Python Memory SDK 0.46.0 with the 364-tool MCP Scraper 0.94.0 contract.

## [0.49.1] - 2026-09-24 — targets mcp-scraper 0.93.1

### Fixed

- Describe two-page Google Search as organic-only, with a partial one-page result when page 2 cannot be delivered. The generated Node, Python, CLI, and cURL contracts now show the delivered-page billing and rich-feature limit.

### Changed

- Release Node scraper and Memory SDKs 0.49.1, CLI 0.48.1, Python scraper 0.47.1, and Python Memory SDK 0.45.1 with the 0.93.1 server contract.

## [0.49.0] - 2026-09-24 — targets mcp-scraper 0.93.0

### Added

- Expose the Google Search light/full mode input and structured same-page SERP feature results in the generated Node, Python, CLI, and cURL contracts. Both modes default to one page; callers request `pages: 2` explicitly.

### Changed

- Document 20 Credits per delivered light page when the primary search succeeds and 35 Credits per delivered full or backup page. Prepared Node `mcpscraper-sdk` and `mcpscraper-memory-sdk` 0.49.0, `mcpscraper-cli` 0.48.0, Python `mcpscraper-sdk` 0.47.0, and Python `mcpscraper-memory-sdk` 0.45.0 for the server 0.93.0 contract.

## [0.48.1] - 2026-09-24 — targets mcp-scraper 0.92.1

### Changed

- Updated the `search_serp` tool contract, typed clients, CLI catalog, REST schema, and public examples to show 20 Credits per delivered page, or 35 Credits per delivered page when the backup supplies the result. The higher requested-page amount is held and settled after delivery.
- Prepared Node `mcpscraper-sdk` 0.48.1, `mcpscraper-cli` 0.47.1, and Python `mcpscraper-sdk` 0.46.1 for the MCP Scraper 0.92.1 pricing contract.

## [0.48.0] - 2026-09-24 — targets mcp-scraper 0.92.0

### Changed

- Regenerated the unified Node, Python, and CLI `search_serp` contract and verified the cURL catalog. Its organic response includes positions, URLs, titles, and descriptions from one page by default or two when requested; legacy location, language, device, recency, and optional-module fields remain accepted but do not alter ordinary searches.
- Prepared `mcpscraper-sdk` and `mcpscraper-memory-sdk` 0.48.0, `mcpscraper-cli` 0.47.0, Python `mcpscraper-sdk` 0.46.0, and Python `mcpscraper-memory-sdk` 0.44.0 for the MCP Scraper 0.92.0 contract.

## [0.47.0] - 2026-09-24 — targets mcp-scraper 0.91.0

### Added

- Added typed TikTok video transcription to the unified 362-tool contract, Node and Python clients, CLI catalog, and cURL reference. The tool accepts a public video or short share URL and returns timed speech or matching public captions.

### Changed

- Regenerated `mcpscraper-sdk` and `mcpscraper-memory-sdk` 0.47.0, `mcpscraper-cli` 0.46.0, Python `mcpscraper-sdk` 0.45.0, and Python `mcpscraper-memory-sdk` 0.43.0 from the MCP Scraper 0.91.0 contract.


## [0.46.0] - 2026-09-22 — targets mcp-scraper 0.90.6 / mcp-memory 1.22.1

### Changed

- Regenerated the Node, Python, CLI, and cURL clients from the exact 361-tool unified contract and 143-tool direct Memory contract.
- Added current two-page SERP completeness, provider-evidence, and Maps retry diagnostics to every generated client surface.

### Removed

- Removed the inactive Personal Assistant MCP, owner OpenAPI, direct Memory context-packet, example, and helper-type surfaces so released clients no longer advertise unavailable production methods.
- Prepared `mcpscraper-sdk` 0.46.0, `mcpscraper-memory-sdk` 0.46.0, `mcpscraper-cli` 0.45.0, Python `mcpscraper-sdk` 0.44.0, and Python `mcpscraper-memory-sdk` 0.42.0.

## [0.45.0] - 2026-09-21 — targets mcp-scraper 0.89.9

### Changed

- Regenerated all 378 Node, Python, CLI, and cURL tool contracts for direct ten-second SERP calls and durable PAA's single 400-second lifetime.
- Added typed phase-timing and retry-breakdown fields to SERP and PAA results so clients can distinguish navigation, expansion, fallback, recovery, and replay costs.
- Prepared `mcpscraper-sdk` 0.45.0, `mcpscraper-memory-sdk` 0.45.0, `mcpscraper-cli` 0.44.0, Python `mcpscraper-sdk` 0.43.0, and Python `mcpscraper-memory-sdk` 0.41.0.

## [0.44.0] - 2026-09-21 — targets mcp-scraper 0.89.8

### Changed

- Regenerated the 378-tool Node, Python, CLI, and cURL contract from MCP Scraper 0.89.8, including the 100-question PAA cap and current timeout guidance.
- Place `search_serp_status` in the Search namespace and `extract_url_status` in the Web namespace instead of the generic fallback namespace.
- Prepared `mcpscraper-sdk` 0.44.0, `mcpscraper-memory-sdk` 0.44.0, `mcpscraper-cli` 0.43.0, Python `mcpscraper-sdk` 0.42.0, and Python `mcpscraper-memory-sdk` 0.40.0.

## [0.43.0] - 2026-09-04 — targets mcp-scraper 0.89.0

### Added

- Add `facebook_reels_inventory` to generated Node, Python, CLI, and cURL contracts, including anonymous limits, partial-result reasons, saved-profile options, and retained URLs for another scan.
- Add a runnable Facebook profile inventory example that hands selected Reel URLs to video transcription. Targets MCP Scraper 0.89.0.

## [0.42.0] - 2026-09-02 — verified against mcp-scraper 0.88.0 / mcp-memory 1.22.0

### Changed

- Made every Node, Python, and CLI Memory client use `MCP_SCRAPER_API_KEY` and the canonical `https://mcpscraper.dev/mcp` endpoint.
- Regenerated the unified surface from the exact 375-tool contract and the Memory-first surface from the strict 148-tool contract.
- Prepared `mcpscraper-sdk` 0.42.0, `mcpscraper-memory-sdk` 0.42.0, `mcpscraper-cli` 0.41.0, Python `mcpscraper-sdk` 0.40.0, and Python `mcpscraper-memory-sdk` 0.38.0.

### Deprecated

- Memory key issuance and scope mutation now fail locally with `legacy_key_issuance_retired`; existing direct credentials retain a one-release revoke window documented by MCP Scraper.

## [0.41.0] - 2026-09-02 — verified against mcp-scraper 0.87.0 / mcp-memory 1.21.2

### Added

- Added typed `pages: 1 | 2` inputs for synchronous and durable PAA harvesting, plus nullable pagination results that report requested and captured pages, per-page organic counts, and a bounded page-two outcome.
- Added a runnable durable two-page PAA example. It reuses one idempotency key, polls the original job, and makes clear that page two adds organic results while PAA is expanded once from the preserved first page.

### Changed

- Regenerated every unified Node, Python, CLI, and cURL surface from the exact 377-tool MCP Scraper 0.87.0 contract.
- Prepared `mcpscraper-sdk` 0.41.0, `mcpscraper-memory-sdk` 0.41.0, `mcpscraper-cli` 0.40.0, Python `mcpscraper-sdk` 0.39.0, and Python `mcpscraper-memory-sdk` 0.37.0.


## [0.40.1] - 2026-09-02 — verified against mcp-scraper 0.86.5 / mcp-memory 1.21.2

### Changed

- Regenerated the 377-tool unified contract and CLI guidance so `reddit_thread` and hydrated `reddit_trending` calls describe the two-primary, two-backup early-stop retry ladder and its 25-comment backup cap.
- Prepared `mcpscraper-sdk` 0.40.1, `mcpscraper-memory-sdk` 0.40.1, `mcpscraper-cli` 0.39.1, Python `mcpscraper-sdk` 0.38.1, and Python `mcpscraper-memory-sdk` 0.36.1 without changing method names or request schemas.

## [0.40.0] - 2026-09-01 — verified against mcp-scraper 0.86.0 / mcp-memory 1.21.2

### Added

- Added exact generated Node and Python bindings for six governed Research tools and twenty-one native CRM tools, exposed as separate `research` and `crm` namespaces.
- Added a runnable synthetic Research-versus-CRM example with explicit, link-only counterpart preview/apply and no external-provider continuation.
- Added governed CRM work search plus pipeline list/upsert bindings so Deals, Tasks, activity timelines, and pipeline setup use the native relationship model.

### Changed

- Regenerated the direct Memory surface from the exact 148-tool Memory 1.21.2 contract and made Python input models honor closed schemas, so cross-domain or unknown governed fields fail before transport.
- Regenerated every unified developer surface from the exact 377-tool MCP Scraper 0.86.0 contract, including the removal of all unproved external CRM provider operations.
- Prepared `mcpscraper-sdk` 0.40.0, `mcpscraper-memory-sdk` 0.40.0, `mcpscraper-cli` 0.39.0, Python `mcpscraper-sdk` 0.38.0, and Python `mcpscraper-memory-sdk` 0.36.0.

### Security

- Kept Salesforce, Pipedrive, Stripe, and every other external CRM provider unavailable: no provider setup or write wrapper exists in generated clients, examples, or package documentation.

## [0.39.0] - 2026-09-01 — verified against mcp-scraper 0.85.0 / mcp-memory 1.20.0

### Changed

- Regenerated the Node, Python, CLI, and cURL surfaces from the exact 369-tool MCP Scraper 0.85.0 contract while preserving the separate 121-tool direct Memory API.
- Kept six provider-neutral X-Ray operations for attribution methodology, observed-plus-reported impact, structured post-purchase surveys, and truthful view-evidence status; the runnable example now demonstrates only that retained contract.
- Prepared `mcpscraper-sdk` 0.39.0, `mcpscraper-memory-sdk` 0.39.0, `mcpscraper-cli` 0.38.0, Python `mcpscraper-sdk` 0.37.0, and Python `mcpscraper-memory-sdk` 0.35.0.

### Removed

- Withdrew `analytics_setup_revenue_source`, `analytics_prepare_revenue_source`, `analytics_apply_revenue_source`, and `analytics_verify_revenue_source` because their provider workflow was not production-ready. Consumers must stop calling these operations; there is no provider-setup SDK replacement in this release, while the six provider-neutral attribution and survey operations remain available.

## [0.38.0] - 2026-09-01 — verified against mcp-scraper 0.84.0 / mcp-memory 1.20.0

### Added

- Added generated Node, Python, CLI, and cURL bindings for governed SaaS revenue-source setup, post-purchase survey lifecycle and reporting, attribution methodology, explicit observed-plus-reported impact, and provider-backed view-evidence status.
- Added a runnable X-Ray SaaS attribution example that inspects methodology and view readiness by default, while requiring explicit environment gates before preparing, applying, or verifying a revenue authority or creating a survey draft.

### Changed

- Regenerated every unified developer surface from the exact 373-tool MCP Scraper 0.84.0 contract while retaining the separate 121-tool direct Memory API.
- Prepared minor releases: `mcpscraper-sdk` 0.38.0, `mcpscraper-memory-sdk` 0.38.0, `mcpscraper-cli` 0.37.0, Python `mcpscraper-sdk` 0.36.0, and Python `mcpscraper-memory-sdk` 0.34.0.

## [0.37.0] - 2026-09-01 — verified against mcp-scraper 0.83.0 / mcp-memory 1.20.0

### Added

- Added generated Node, Python, CLI, and cURL bindings for tag-only X-Ray setup: prepare, apply, verify, and the one-conversation setup facade.
- Added generated bindings for creating a pre-registered experiment, changing its governed lifecycle state, and reading evidence plus automatic guardrail evaluation.

### Changed

- Regenerated all developer surfaces from the exact 363-tool MCP Scraper 0.83.0 contract.
- Prepared minor releases: `mcpscraper-sdk` 0.37.0, `mcpscraper-memory-sdk` 0.37.0, `mcpscraper-cli` 0.36.0, Python `mcpscraper-sdk` 0.35.0, and Python `mcpscraper-memory-sdk` 0.33.0.

## [0.36.1] - 2026-08-31 — verified against mcp-scraper 0.81.0 / mcp-memory 1.20.0

### Changed

- Regenerated the Node, Python, CLI, and cURL contracts so `reddit_thread` and `reddit_trending` describe the managed residential primary path, bounded backup behavior, and 25-comment recovery limit shipped by MCP Scraper 0.81.0.
- Prepared patch releases: `mcpscraper-sdk` 0.36.1, `mcpscraper-memory-sdk` 0.36.1, `mcpscraper-cli` 0.35.1, Python `mcpscraper-sdk` 0.34.1, and Python `mcpscraper-memory-sdk` 0.32.1.

## [0.36.0] - 2026-08-29 — verified against mcp-scraper 0.80.0 / mcp-memory 1.20.0

### Added

- Added generated Node, Python, CLI, and cURL bindings for all 17 governed Personal Assistant MCP tools, including owner-safe diagnostics, confirmed delivery tests, immutable command review, approval decisions, conversations, grants, and Twilio number workflows.
- Added the separately named 77-operation Assistant owner REST contract, including schedules, reminders, recipient claims, consent content, and confirmed lifecycle operations, without replacing the established scraper REST OpenAPI contract.
- Added direct Memory bindings for the five Assistant context-packet operations, including creation, retrieval, lifecycle changes, listing, and share acceptance.
- Added compile-checked TypeScript and Python Assistant examples plus public cursor, idempotency, command, and approval-decision types.
- Added the Foundation REST and bounded archive-reading clients needed by durable Assistant research and crawl workflows.

### Changed

- Regenerated the durable PAA status contract with stable job, operation, and task correlation IDs; typed lifecycle counters; recent per-control 0.7/1.0/1.4-second confirmation outcomes; and interruption-safe telemetry summaries.
- Regenerated all six unified developer surfaces from the exact 356-tool MCP Scraper source manifest and all direct Memory clients from the exact 121-tool Memory contract.
- Made Assistant generation fail closed when a source tool omits a schema or generation would otherwise emit an unknown or open index-signature fallback; message sends now accept at most ten opaque attachment references.
- Exposed PAA lifecycle diagnostics that distinguish target completion, proven frontier exhaustion, interruption, and exhausted automatic recovery while preserving complete question, AI Overview, and ranked-link material.
- Prepared backward-compatible minor releases: `mcpscraper-sdk` 0.36.0, `mcpscraper-memory-sdk` 0.36.0, `mcpscraper-cli` 0.35.0, Python `mcpscraper-sdk` 0.34.0, and Python `mcpscraper-memory-sdk` 0.32.0.

## 2026-08-27 — verified against mcp-scraper 0.73.0 / mcp-memory 1.19.1

### Added

- Added `analytics_list_journeys` across Node, Python, CLI, and cURL with explicit `confirmed`, `best_guess`, and `all` branches that never merge candidate-assisted totals into confirmed reporting.
- Added complete typed enhanced Journey responses for session and visitor reads: subject, date range, summary, common pages, acquisition, event breakdown, sessions, chronology, and pagination.
- Added a runnable X-Ray Journey example and executable contract tests for selectors, date windows, nullable candidate evidence, and complete output parity.

### Changed

- Regenerated all six unified developer surfaces from the exact 331-tool MCP Scraper 0.73.0 source manifest.
- Prepared `mcpscraper-memory-sdk` 0.33.0, `mcpscraper-sdk` 0.33.0, `mcpscraper-cli` 0.32.0, Python `mcpscraper-sdk` 0.32.0, and Python `mcpscraper-memory-sdk` 0.30.0.
- Kept the Node Memory package's published declarations to the canonical ESM type file so CommonJS and ESM consumers share one definition without a redundant 9.3 MB archive copy.

## 2026-08-27 — verified against mcp-scraper 0.72.6 / mcp-memory 1.19.1

### Added

- Added exact Node, Python, CLI, cURL, and OpenAPI contracts for all ten Gmail workflow tools: complete message and attachment reads, immutable selections, full exports, reviewed bulk management and deletion, and resumable Memory imports.
- Added runnable complete Gmail-to-Memory and reversible bulk-label examples. Permanent deletion remains excluded from runnable examples and carries an explicit irreversible-action warning.
- Added direct Memory `file_asset_save` and `file_asset_get` clients for Node and Python, including scraper-key Memory namespace access for Gmail attachments.

### Changed

- Regenerated all six unified developer surfaces from the exact 330-tool MCP Scraper 0.72.6 manifest and all direct Memory surfaces from the exact 116-tool Memory 1.19.1 contract.
- Prepared `mcpscraper-memory-sdk` 0.32.0, `mcpscraper-sdk` 0.32.0, `mcpscraper-cli` 0.31.0, Python `mcpscraper-sdk` 0.31.0, and Python `mcpscraper-memory-sdk` 0.29.0.

### Fixed

- Public Memory clients now expose every generated namespace, preventing newly generated file-attachment methods from existing in models without a callable client path.

## 2026-08-27 — verified against mcp-scraper 0.69.1 / mcp-memory 1.18.1

### Fixed

- Added the provider-required `testEventCode` and `testId` fields to `analytics_test_activation_destination` across Node, Python, Memory, CLI, and cURL contracts.

### Changed

- Prepared `mcpscraper-memory-sdk` 0.31.10, `mcpscraper-sdk` 0.31.1, `mcpscraper-cli` 0.30.1, Python `mcpscraper-sdk` 0.30.1, and Python `mcpscraper-memory-sdk` 0.28.10.

## 2026-08-27 — verified against mcp-scraper 0.69.0 / mcp-memory 1.18.1

### Added

- Added typed Node, Python, CLI, and cURL operations for X-Ray onboarding, consent coverage and withdrawal, sessions and visitors, confirmed and candidate-assisted journeys, inference review, funnels, saved views, lead scores, prediction eligibility, CRM discovery/provisioning/sync, privacy export/deletion, and activation asset validation.

### Changed

- Regenerated the complete developer contract from the exact 315-tool server manifest while preserving the compact runtime-discovery policy and 101 Memory tools.
- X-Ray mutations now expose operation-specific outputs, destructive annotations, bounded results, explicit idempotency keys, and separate CRM person-sync versus pipeline-event contracts.
- Prepared `mcpscraper-memory-sdk` 0.31.9, `mcpscraper-sdk` 0.31.0, `mcpscraper-cli` 0.30.0, Python `mcpscraper-sdk` 0.30.0, and Python `mcpscraper-memory-sdk` 0.28.9.

## 2026-08-26 — verified against mcp-scraper 0.68.0 / mcp-memory 1.18.1

### Added

- Added typed Node, Python, CLI, and cURL bindings for X-Ray event-definition listing, creation, updates, archival, and safe dry-run matching across browser and CMS hosts.

### Changed

- Regenerated the unified contract at 275 tools, including the new X-Ray conversion-management surface, while preserving 101 mirrored Memory tools.
- Prepared `mcpscraper-memory-sdk` 0.31.8, `mcpscraper-sdk` 0.30.8, `mcpscraper-cli` 0.29.8, Python `mcpscraper-sdk` 0.29.8, and Python `mcpscraper-memory-sdk` 0.28.8.

## 2026-08-26 — verified against mcp-scraper 0.67.1 / mcp-memory 1.18.1

### Changed

- Regenerated `commons_host_image` across Node, Python, CLI, and cURL clients so one typed call accepts exactly one pasted or generated base64 image, owner-scoped artifact, direct image URL, or webpage URL and returns permanent-hosting provenance.
- Bound the generated contract to the 0.67.1 server patch, which preserves readable JSON while also returning the same successful Commons image result through MCP `structuredContent`.
- Prepared `mcpscraper-memory-sdk` 0.31.7, `mcpscraper-sdk` 0.30.7, `mcpscraper-cli` 0.29.7, Python `mcpscraper-sdk` 0.29.7, and Python `mcpscraper-memory-sdk` 0.28.7.

## 2026-08-26 — verified against mcp-scraper 0.66.7 / mcp-memory 1.18.1

### Changed

- Regenerated the Commons host, validate, and submit contracts so Node, Python, CLI, and cURL consumers receive the image-first workflow, permanent-image field guidance, and typed validation readiness diagnostics.
- Prepared `mcpscraper-memory-sdk` 0.31.6, `mcpscraper-sdk` 0.30.6, `mcpscraper-cli` 0.29.6, Python `mcpscraper-sdk` 0.29.6, and Python `mcpscraper-memory-sdk` 0.28.6.

## 2026-08-25 — verified against mcp-scraper 0.66.5 / mcp-memory 1.18.1

### Changed

- Local Sourcebook capture and status guidance now distinguishes accepted processing from publication, requires terminal status checking, and tells callers to present the exact live profile URL when publication succeeds.
- Prepared `mcpscraper-memory-sdk` 0.31.5, `mcpscraper-sdk` 0.30.5, `mcpscraper-cli` 0.29.5, Python `mcpscraper-sdk` 0.29.5, and Python `mcpscraper-memory-sdk` 0.28.5.

## 2026-08-25 — verified against mcp-scraper 0.66.4 / mcp-memory 1.18.1

### Changed

- Added typed `userLabel`, `providerAccountId`, `providerAccountEmail`, `providerAccountName`, and `providerIdentityStatus` results to `list_service_connections` so programmatic clients can distinguish multiple accounts connected to one provider.
- Prepared `mcpscraper-memory-sdk` 0.31.4, `mcpscraper-sdk` 0.30.4, `mcpscraper-cli` 0.29.4, Python `mcpscraper-sdk` 0.29.4, and Python `mcpscraper-memory-sdk` 0.28.4.

## 2026-08-25 — verified against mcp-scraper 0.66.3 / mcp-memory 1.18.1

### Changed

- Made the complete server build manifest the only accepted source for generated MCP output types. Runtime `tools/list` remains a compact discovery projection and is no longer treated as a schema source.
- Prepared `mcpscraper-memory-sdk` 0.31.3, `mcpscraper-sdk` 0.30.3, `mcpscraper-cli` 0.29.3, Python `mcpscraper-sdk` 0.29.3, and Python `mcpscraper-memory-sdk` 0.28.3.

### Fixed

- Release validation now requires hosted runtime discovery to advertise zero output schemas while preserving the complete 259-tool output contract in Node, Python, CLI, and cURL artifacts.
- The unified Node and Python MCP clients now parse production `text/event-stream` JSON-RPC envelopes as well as direct JSON responses, so generated typed methods work against the hosted MCP endpoint.

## 2026-08-24 — verified against mcp-scraper 0.66.2 / mcp-memory 1.18.1

### Changed

- Regenerated the canonical 259-tool MCP contract and its Node, Python, and CLI projections from the final mcp-scraper 0.66.2 server manifest; the cURL catalog remains contract-identical because tool names and top-level descriptions did not change.
- Clarified `harvest_paa` idempotency across generated forms: reuse an optional key only after an uncertain or lost response to the same logical call, and use a new key for an intentional retry after terminal failure. The key suppresses duplicate starts; it is not the run identifier.
- Removed repository-only lockfiles and generator scripts from Python source distributions; wheels and sdists continue to contain only the public client contract and required packaging metadata.
- Prepared `mcpscraper-memory-sdk` 0.31.2, `mcpscraper-sdk` 0.30.2, `mcpscraper-cli` 0.29.2, Python `mcpscraper-sdk` 0.29.2, and Python `mcpscraper-memory-sdk` 0.28.2.

### Fixed

- Live contract verification now applies the same shared public-telemetry projection used by generation and source-manifest verification, so internal attempt diagnostics neither leak into SDK forms nor create false hosted-versus-generated schema drift.

## 2026-08-24 — verified against mcp-scraper 0.66.1 / mcp-memory 1.18.1

### Changed

- Raised the default Node and Python REST/MCP client wait window from 300 to 590 seconds while leaving an operator override, matching the server's compatibility ceiling without claiming that an active durable operation was cancelled.
- Timeout errors now distinguish a client that stopped waiting from durable server work that may still be running and direct callers to the existing job or idempotency key.
- Prepared `mcpscraper-memory-sdk` 0.31.1, `mcpscraper-sdk` 0.30.1, `mcpscraper-cli` 0.29.1, Python `mcpscraper-sdk` 0.29.1, and Python `mcpscraper-memory-sdk` 0.28.1.

## 2026-08-24 — verified against mcp-scraper 0.66.0 / mcp-memory 1.18.1

### Added

- Added generated Node and Python bindings, CLI forms, and cURL catalog entries for durable lead-list upload, import, enrichment, and status workflows, including model-authored owner/leadership query templates and bounded AI Overview citation evidence.
- Added typed `analyze_site_similarity` inputs and outputs across every unified client surface.

### Changed

- Regenerated the unified catalog directly from the final 0.66.0 server artifact at 259 tools: 158 MCP Scraper tools plus 101 mirrored Memory tools.
- Prepared `mcpscraper-memory-sdk` 0.31.0, `mcpscraper-sdk` 0.30.0, `mcpscraper-cli` 0.29.0, Python `mcpscraper-sdk` 0.29.0, and Python `mcpscraper-memory-sdk` 0.28.0.

### Fixed

- Added a source-contract SHA-256 and release check that fails when the SDK's tool count, generated-from version, or normalized tool contract differs from the final MCP server manifest.
- Made Python parity verification apply the generator's reserved-keyword escape, so `lead_list_import` correctly verifies its callable `import_` method instead of failing after successful generation.

## 2026-08-23 — verified against mcp-scraper 0.63.1 / mcp-memory 1.18.1

### Added

- Added typed REST methods for direct site-export text and image reads, plus generated `site_export_read` and `site_export_image` bindings across Node, Python, CLI, and cURL surfaces.
- Added CLI `export-status`, `export-read`, and `export-image` commands; `crawl` now starts a durable export that defaults to complete JSON, acquired HTML, Markdown, and links with retry-safe idempotency.

### Changed

- Standardized REST and MCP transport timeouts at 300 seconds in the Node and Python clients and preserve the service's structured timeout/error envelope when it is available.
- Expanded extraction requests and models with HTML, media preservation, component warnings, detailed public error codes, and `refund_pending` settlement state.
- Regenerated the unified catalog at 254 tools: 153 MCP Scraper tools plus 101 mirrored Memory tools, with exact parity across every generated interface.
- Prepared `mcpscraper-memory-sdk` 0.30.0, `mcpscraper-sdk` 0.29.0, `mcpscraper-cli` 0.28.0, Python `mcpscraper-sdk` 0.28.0, and Python `mcpscraper-memory-sdk` 0.27.0.

### Fixed

- Added `site_export_format_unavailable` to the generated and runtime-safe public error enums so older exports report a detailed, non-retryable representation mismatch instead of being collapsed into a generic client error.
- Updated `mcpscraper-sdk` to resolve the current `mcpscraper-memory-sdk` workspace dependency; the stale nested 0.28.0 package silently removed five generated methods from the Node scraper surface.
- Made the public product count check derive its invariant from the canonical manifest instead of maintaining a second hardcoded tool total.

## 2026-08-21 — verified against mcp-scraper 0.62.0 / mcp-memory 1.18.1

### Added

- Added `idempotencyKey` to `extract_url`, `harvest_paa`, and `search_serp` across every generated surface.
- Added `commons_update_editorial_article`, `commons_get_proposal`, and `commons_host_image` to the unified catalog.

### Changed

- Refreshed the generated 252-tool MCP projection (was 249), updating the split to 151 MCP Scraper plus 101 mirrored Memory tools across the canonical manifest and every generated client, CLI catalog, and cURL catalog.
- Synced `extract_url` and `extract_site` descriptions with their real plain-fetch-first, browser-fallback-on-failure transport behavior.
- Synced `commons_submit_entity`'s description with its current governed-write workflow.
- Fixed a stale hardcoded tool count (`249`, and a separately stale `102` for the direct memory API's tool count in `packages/scraper-python/README.md`) across `README.md`, `packages/cli/README.md`, `packages/scraper/README.md`, `packages/scraper-python/README.md`, `packages/memory/README.md`, and `packages/memory-python/README.md`. The public-product-contract check's own count assertion (`scripts/check-public-product-contract.ts`) now derives its expected value from the manifest instead of hardcoding a second literal, so this class of drift can't silently reappear.
- Prepared `mcpscraper-memory-sdk` 0.29.0, `mcpscraper-sdk` 0.28.0, `mcpscraper-cli` 0.27.0, Python `mcpscraper-sdk` 0.27.0, and Python `mcpscraper-memory-sdk` 0.26.0.

### Note

This sync's `contracts/mcp.tools.json` source was generated locally from mcp-scraper's `codex/extract-transport-description-clarity` branch before it merged as [PR #189](https://github.com/VilovietaSEO/mcp-scraper/pull/189), so this SDK sync and that description-clarity work didn't need to happen twice. Confirmed zero diff in the tool schema/description source files between that generation point and the commit that actually merged (`b298a7ce`) and shipped as mcp-scraper 0.62.0 — this contract is accurate as published.

## 2026-08-14 — verified against mcp-scraper 0.55.0 / mcp-memory 1.17.2

### Added

- Added typed Node and Python public-error envelopes, verification-challenge and timeout helpers, and quantity-based concurrency pack and account models with actionable recovery details.
- Added a deterministic public-product convergence check covering TypeScript, Python, CLI, and cURL projections so tool inventory, search rates, concurrency packs, and vendor-neutral schemas cannot silently drift.

### Changed

- Refreshed the generated 249-tool MCP projection across the canonical manifest and generated clients while preserving the 148 MCP Scraper plus 101 mirrored Memory split.
- Updated public SDK and CLI documentation to the current 60-Credit SERP rate, 400 Credits plus 10 Credits per returned PAA question, and $5/month two-browser concurrency packs whose quantity scales slots and price linearly.
- Replaced an infrastructure-specific connected-service transport value with the stable `managed_oauth` public category across generated contracts and bindings.
- Prepared `mcpscraper-memory-sdk` 0.28.0, `mcpscraper-sdk` 0.27.0, `mcpscraper-cli` 0.26.0, and Python `mcpscraper-sdk` 0.26.0; Python `mcpscraper-memory-sdk` remains 0.25.3 because its packaged direct-Memory contract did not change.

## 2026-08-14 — verified against mcp-scraper 0.54.2 / mcp-memory 1.17.2

### Added

- Added typed bindings for the three persistent SERP identity tools and synchronized the unified catalog from 246 to 249 tools.

### Changed

- Regenerated Node, Python, CLI, and cURL contracts for the managed Google SERP/PAA transport, unchanged-query location semantics, same-page SERP feature flags, and current Maps descriptions accumulated through MCP Scraper 0.54.2.
- Updated `reddit_trending` with week, 30-day, and all-time discovery, exact quoted phrases, and the managed Google discovery contract; updated `reddit_thread` with canonical URLs and explicit normal/old Reddit retrieval sources.
- Prepared `mcpscraper-memory-sdk` 0.27.3, `mcpscraper-sdk` 0.26.3, `mcpscraper-cli` 0.25.3, and both Python packages 0.25.3.

## 2026-08-11 — verified against mcp-scraper 0.52.3 / mcp-memory 1.17.2

### Fixed

- Regenerated every unified client and catalog after the server removed the remaining anti-bot infrastructure brand from `browser_screenshot`; direct Memory bindings remain contract-identical.
- Prepared `mcpscraper-memory-sdk` 0.27.2, `mcpscraper-sdk` 0.26.2, `mcpscraper-cli` 0.25.2, and both Python packages 0.25.2.

## 2026-08-11 — verified against mcp-scraper 0.52.2 / mcp-memory 1.17.2

### Changed

- Regenerated all 246 unified MCP bindings and all 114 direct Memory bindings so embedded descriptions require hybrid Smart RAG before inventory tools for ordinary discovery; tool names and schemas are unchanged.
- Added a durable release-history link to every packaged README so npm and PyPI consumers can inspect the audience-specific SDK changelog.
- Prepared `mcpscraper-memory-sdk` 0.27.1, `mcpscraper-sdk` 0.26.1, `mcpscraper-cli` 0.25.1, and both Python packages 0.25.1.

### Fixed

- Closed the description-only contract gap left by the MCP Scraper 0.52.1 release, which updated the live servers without regenerating the SDK, CLI, and Python contract surfaces that embed tool guidance.

## 2026-08-10 — verified against mcp-scraper 0.52.0 / mcp-memory 1.15.0

### Added

- Added typed Node, Python, CLI, and cURL inputs for opt-in Google Maps listing-photo collection, owner/all scopes, bounded gallery traversal, inline image previews, and owner-scoped archives.
- Added typed website-media preservation controls and outputs for rendered/lazy-loaded media, completeness evidence, logo candidates, proof images, structured-data logos, and provenance-ranked brand colors.
- Synchronized the direct 114-tool Memory clients with the live artifact-template contract, including registered preset metadata and renderer-specific create/update inputs.

### Changed

- Regenerated all 246 unified MCP bindings from MCP Scraper 0.52.0, including contract drift accumulated since the SDK's 0.49.0 snapshot while preserving the existing tool count and method namespaces; the direct Memory surface remains at 114 tools.
- Prepared `mcpscraper-memory-sdk` 0.27.0, `mcpscraper-sdk` 0.26.0, `mcpscraper-cli` 0.25.0, and both Python packages 0.25.0.

## 2026-08-05 — verified against mcp-scraper 0.49.0 / mcp-memory 1.15.0

### Added

- Added typed Node, Python, CLI, and cURL bindings for `commons_get_entity_linkset`, including its read-only annotations and governed RFC 9264 input/output contract.
- Caught every generated client up to the full 246-tool MCP Scraper catalog, including Transparent Commons publications, X-Ray analytics, registered artifact-template examples, and the current image and scheduled-result schemas.

### Changed

- Added first-class `analytics` and `artifacts` SDK namespaces for the newly synchronized tools instead of leaving them in the fallback category.
- Prepared `mcpscraper-memory-sdk` 0.26.3, `mcpscraper-sdk` 0.25.3, `mcpscraper-cli` 0.24.3, and both Python packages 0.24.3.

## 2026-08-04 — verified against mcp-scraper 0.45.0 / mcp-memory 1.15.0

### Added

- Added governed Schema.org `LocalBusiness` subtype selection to the Local Sourcebook prepare, validate, and capture bindings for Node, Python, and the CLI contract catalog.

### Changed

- Documented the fixed 10-Credit create and 2-Credit edit prices for Local Sourcebook and Transparent Commons writes, including free validation, idempotent retry protection, and included Sourcebook acquisition.
- Prepared `mcpscraper-memory-sdk` 0.26.2, `mcpscraper-sdk` 0.25.2, `mcpscraper-cli` 0.24.2, and both Python packages 0.24.2.

## 2026-08-04 — verified against mcp-scraper 0.44.2 / mcp-memory 1.15.0

### Changed

- Updated the Local Sourcebook v2 write contract so subscribers provide only business identity and canonical tags; generated Node, Python, CLI, and cURL bindings no longer expose owner-authored listing payloads, submission revisions, or direct public-claim edits.
- Documented evidence-compiled automatic publication and refresh behavior across the generated contract surfaces.
- Prepared `mcpscraper-memory-sdk` 0.26.1, `mcpscraper-sdk` 0.25.1, `mcpscraper-cli` 0.24.1, and both Python packages 0.24.1.

## 2026-08-04 — verified against mcp-scraper 0.44.1 / mcp-memory 1.15.0

### Added

- Generated TypeScript, Python, CLI, and cURL bindings for the complete Local Sourcebook contract/tag/prepare/validate/capture/status/refresh workflow and all nine Transparent Commons search, entity, proposal, ledger, and filter tools.
- Added typed image project, folder, and asset namespaces from the direct Memory and unified MCP catalogs.

### Fixed

- Updated the live MCP manifest and drift readers to parse Streamable HTTP event-stream responses as well as plain JSON.

### Changed

- Regenerated every public client surface from the live 215-tool MCP Scraper 0.44.1 contract and the direct 114-tool Memory contract.
- Prepared `mcpscraper-memory-sdk` 0.26.0, `mcpscraper-sdk` 0.25.0, `mcpscraper-cli` 0.24.0, and both Python packages 0.24.0.

## 2026-07-30 — verified against mcp-scraper 0.42.0 / mcp-memory 1.15.0

### Added

- Generated TypeScript, Python, CLI, and cURL bindings for the Scheduled Results Inbox and versioned artifact-template contracts: template list/get/create/version/archive, cross-automation run list/get/open/unopen/archive, and scoped run-artifact view-link create/revoke.
- Added schema-derived `artifactSelection` support to scheduled-action create/update clients. `{mode:"none"}` disables only rendered HTML; `{mode:"saved_template"}` pins one exact immutable template version.

### Changed

- Expanded the direct hosted Memory contract to 102 tools and the unified MCP contract to 188 tools, with deterministic regeneration and parity checks for every public surface.
- Prepared `mcpscraper-memory-sdk` 0.25.0, `mcpscraper-sdk` 0.24.0, `mcpscraper-cli` 0.23.0, and both Python packages 0.23.0.

## 2026-07-30 — verified against mcp-scraper 0.40.3

### Security

- Node and Python scraper clients now collapse every server-side 5xx response into the first-party `service_unavailable` contract. Upstream service names, provider URLs, organization/account billing state, and unreviewed infrastructure diagnostics cannot escape through `ScraperApiError`, even if a future backend route misses its own sanitizer.
- Prepared `mcpscraper-sdk` 0.23.1 and Python `mcpscraper-sdk` 0.22.1. The CLI's existing `^0.23.0` dependency accepts the hardened Node client without a separate CLI release.

## 2026-07-28 — verified against mcp-scraper 0.39.0 / mcp-memory 1.13.0

### Added

- Typed `editorial.createReadingRoom`, `editorial.readingRoomGuide`, and `editorial.renewReadingRoomDownload` Node bindings, with matching Python, CLI, and cURL surfaces. Agents can first retrieve the editorial method, then render a source-grounded edition as a private hosted HTML artifact or a non-overwriting local stdio file.

### Changed

- Regenerated the canonical unified contract and every generated client from MCP Scraper 0.39.0: 175 tools total, split between 85 MCP Scraper tools and 90 mirrored Memory tools.
- Prepared `mcpscraper-memory-sdk` 0.24.0, `mcpscraper-sdk` 0.23.0, `mcpscraper-cli` 0.22.0, and both Python packages 0.22.0.

## 2026-07-28 — verified against mcp-scraper 0.38.0 / mcp-memory 1.13.0

### Added

- Typed `web.archiveRead` (Node) and `web.archive_read` (Python) bindings for the new `archive_read` MCP tool. It lists bounded public ZIP files, reads selected UTF-8 entries with byte-window continuation, and can preserve the complete selected file in the tenant Library vault.
- Runnable Node, Python, CLI, and cURL examples covering ZIP listing, selected-file reading, and opt-in Library deposit.

### Changed

- Regenerated the canonical unified contract and every generated client from MCP Scraper 0.38.0: 172 tools total, split between 82 scraper/browser/workflow/connection tools and 90 mirrored Memory tools.
- Prepared `mcpscraper-memory-sdk` 0.23.0, `mcpscraper-sdk` 0.22.0, `mcpscraper-cli` 0.21.0, and both Python packages 0.21.0.

## [2026-07-28] - verified against mcp-scraper 0.37.0 / mcp-memory 1.13.0

### Added

- `merge-memory-tags` in the unified MCP contract and the generated TypeScript, Python, and CLI clients. It collapses a duplicate tag into the canonical one across an account, retagging every note and recording the retired spelling as an alias.
- SDK category/legacyId mappings for `update-scheduled-action` and `list-scheduled-action-runs`, which shipped in mcp-memory but had no mapping here, so the memory manifest could not be regenerated at all until now.

### Changed

- Regenerated the unified contract from mcp-scraper 0.37.0 (previously 0.34.1) — 165 to 171 tools, memory 89 to 92. Catching up three product releases changed `search_serp`'s output contract, which now requires `resultQuality`, `degradedResult`, `degradationReasons`, and `retryRecommended`.
- The unified-bindings test now asserts against the contract's own tool count rather than a frozen literal, which had been failing since the catalog grew past 165.

## 2026-07-27 — verified against mcp-scraper 0.35.0

- Regenerated the complete 170-tool Node, Python, CLI, and cURL surfaces, including typed `web.mapWaybackSnapshots`, `directory.workflowStatus`, and `directory.locationMarkets` methods.
- Updated connected-service guidance and schemas for authenticated Zoom transcript export, server-side Gmail MIME construction, required Calendar invitees/context, and required Zoom agendas.
- Preserved the accepted Google location contract: direct egress remains the default while location supplies UULE and missing city text; optional configured-proxy controls remain available.
- Run SDK TypeScript generators, validators, and tests through Node's `--import tsx` hook so managed sandboxes do not fail on the `tsx` CLI's Unix IPC socket.
- Prepared `mcpscraper-sdk` and `mcpscraper-memory-sdk` 0.21.0, `mcpscraper-cli` 0.19.0, and both Python packages 0.19.0.

## 2026-07-24 — verified against mcp-scraper 0.34.0

- `search_serp` (and the REST `/harvest/sync` body) gains an optional `recency` window (`day`|`week`|`month`|`year`) that applies Google's past-day/week/month/year time filter. Omit for all-time.
- `reddit_trending` catches up to its live shape: added the `window` (`week`|`month`) input, raised `maxThreads` to a 40 max / 20 default (scrape-all), and the response now carries `candidatesFound`, `partial`, and `searchQuery` (was `searchUrl`). Fresh MCP client model files were generated for it (the contract had been 166 tools / one release behind; now 167).
- Added the `/reddit/trending` path to the REST OpenAPI contract (it had never been documented).
- Fixed the unified-manifest sync check, which still hardcoded `165` despite the prior "count-agnostic" pass — it now derives the expected count from the manifest itself.
- Regenerated all clients (167 tools). Published `mcpscraper-sdk` 0.20.0, `mcpscraper-memory-sdk` 0.20.0, `mcpscraper-cli` 0.18.0, Python packages 0.18.0.

## 2026-07-23 — verified against mcp-scraper 0.33.5

- Public output schemas no longer document internal diagnostic fields (per-attempt execution detail). The typed contract is leaner; response payloads are otherwise unchanged.
- Made the tool-catalog sync **count-agnostic** — adding a tool no longer requires editing hardcoded counts across the generators, parity scripts, and tests, and an unmapped tool now falls back to an `other` category with a warning instead of failing the sync.
- Regenerated all clients (166 tools). Published `mcpscraper-sdk` 0.19.0, `mcpscraper-memory-sdk` 0.19.0, `mcpscraper-cli` 0.17.0, Python packages 0.17.0.

## 2026-07-22 — verified against mcp-scraper 0.33.4

- `proxyMode` on the search and maps tools now exposes `configured` and `none` only; a prior geo-targeted option was removed upstream. Regenerated the MCP contract, OpenAPI, and all clients.
- Tightened tool and field descriptions across the contract to state intent without internal routing detail.
- Corrected two fields to match the live API: a diagnostic session-id output field is now `browserSessionId`, and a non-existent fallback flag was removed from the crawl endpoints.
- Refreshed the catalog to 166 unified tools (77 MCP Scraper + 89 memory), including the new `gmail_search_contacts`.
- Published: `mcpscraper-sdk` 0.18.0, `mcpscraper-memory-sdk` 0.18.0, `mcpscraper-cli` 0.16.0, Python packages 0.16.0.

## 2026-07-22 — verified against mcp-scraper 0.32.0

- `maps_search` gains an optional `includeServices` input and its `proxyMode` default is now `none`; regenerated the MCP contract, OpenAPI, and all clients (scraper `0.17.0`, memory `0.17.0`, cli `0.15.0`, python packages `0.15.0`).
- Reconciled a pre-existing CLI version drift (`CLI_VERSION` was `0.13.0` while `package.json` was `0.14.0`).

## 2026-07-21 — runtime 0.31.0 (Vault Taxonomy v2)
- `contracts/mcp.tools.json` resynced from mcp-scraper 0.31.0's generated manifest (165 tools): 16-vault taxonomy (new Organizations vault, Examples and Inspirations and Communication renames with permanent aliases), required/recommended vault primitives, Inbox naming, richer output schemas.
- `contracts/memory.tools.json` resynced from live memory.mcpscraper.dev (89 tools) with the same taxonomy.
- Regenerated unified MCP clients (TS/Python/CLI) and direct-memory clients; typed outputs now parse where the runtime publishes structured schemas (e.g. `search_serp`), so results are pydantic models rather than raw dicts in Python.
- Published: `mcpscraper-memory-sdk` 0.16.0, `mcpscraper-cli` 0.14.0; Python packages tagged 0.14.0. `mcpscraper-sdk` (TS scraper REST client) unchanged.

## Python SDKs 0.13.1
- Published both Python SDKs to PyPI and changed the public installation guidance from GitHub source URLs to `pip install` packages.

## mcpscraper-memory-sdk 0.15.1
- Ensure the published package builds its declared `dist` entrypoints during `prepack`; 0.15.0 is deprecated because its tarball omitted them.

## mcpscraper-memory-sdk 0.15.0 / mcpscraper-sdk 0.16.0 / Python SDKs 0.13.0 / mcpscraper-cli 0.13.0
- Regenerated the direct 89-tool Memory and complete 165-tool MCP Scraper Node, Python, CLI, and cURL clients from the live mcp-memory 1.10.0 and MCP Scraper 0.28.0 contracts.
- Added typed `access.getVaultAppLink` / `access.get_vault_app_link` and `access.revokeVaultAppLink` / `access.revoke_vault_app_link` bindings for the independent mobile Vault App link lifecycle.

## mcpscraper-sdk 0.15.1 / mcpscraper-cli 0.12.1
- Added mandatory prepack builds so published npm tarballs always include the declared `dist` entrypoints.
- Replaced and deprecated the incomplete `mcpscraper-sdk` 0.15.0 and `mcpscraper-cli` 0.12.0 tarballs.

## mcpscraper-memory-sdk 0.14.0 / mcpscraper-sdk 0.15.0 / Python SDKs 0.12.0 / mcpscraper-cli 0.12.0
- Regenerated the complete 163-tool Node, Python, CLI, and cURL surfaces for MCP Scraper 0.26.0, including the typed `connections.testServiceConnection` / `connections.test_service_connection` health check and the current 87-tool Memory contract.
- Updated SDK validation and public inventory copy to the canonical split of 76 scraper/browser/workflow/billing/connection tools plus 87 Memory tools.

## mcpscraper-sdk 0.14.1
- Documented the six live Google Search Console API batch tools released with MCP Scraper 0.24.0, including exact read/action routing, bounded inputs, per-item receipts, destructive dry-run confirmation, and scheduled-agent availability.
- Clarified that provider-native batches use the existing schema-discovered connection bridge and do not require database persistence or regenerated SDK methods.

## mcpscraper-memory-sdk 0.13.0 / mcpscraper-sdk 0.14.0 / Python SDKs 0.11.0 / mcpscraper-cli 0.11.0
- Regenerated the complete 160-tool Node, Python, CLI, and cURL surfaces against MCP Scraper 0.23.0.
- Added typed `connections.exportSearchConsoleTableData` / `connections.export_search_console_table_data` methods for private, server-filtered JSONL downloads from scheduled Search Console tables.
- Documented the AI-safe workflow distinction: live API export for fresh data, `connection_sync` for scheduling, `tableName` plus table tools for persisted filtering, and the new export method for downloading filtered stored rows.

## mcpscraper-memory-sdk 0.12.0 / mcpscraper-sdk 0.13.0 / Python SDKs 0.10.0 / mcpscraper-cli 0.10.0
- Added `search_console_performance` to the generated Node, Python, and CLI connected-data export input, continuation, and output enums.
- Regenerated the rich 159-tool unified contract from MCP Scraper 0.21.5 without dropping output schemas.
- Added Search Console examples for immediate, scheduled, and private Memory delivery to the public SDK and cURL guidance.

## mcpscraper-memory-sdk 0.11.4 / mcpscraper-sdk 0.12.4 / mcpscraper-cli 0.9.3
- Regenerated the unified Node, Python-source, CLI, and cURL bindings from MCP Scraper 0.21.4's rich 159-tool manifest while preserving complete input and output schemas for SDK consumers.
- Added retry-safe Node and Python convenience methods for `POST /serp-intelligence/capture`: optional `idempotencyKey` / `idempotency_key` inputs plus `captureWithReceipt` / `capture_with_receipt` methods that expose the server-accepted key. The OpenAPI contract now documents the request/response headers and `409 idempotency_conflict` response.
- Corrected the capture response billing contract so `billing.creditsUsed` is required and removed body-only request/job identifiers that the endpoint does not return.
- Corrected page-snapshot inputs so callers must provide exactly one of `urls` or structured `targets`; structured targets now require a URL and reject unknown fields.
- Corrected `POST /serp-intelligence/capture` billing documentation: the service holds 14 Credits and settles to 4 for headless execution or 14 for headful escalation.
- Documented optional embedded page snapshots at 1 Credit per attempted URL, with requested capacity held up front and unused capacity refunded.

## mcpscraper-sdk 0.12.3
- Updated `POST /harvest/sync`'s `serpOnly` description to match MCP Scraper 0.21.3's adaptive SERP pricing: 4 credits when served headless (typical), 14 credits if a block forces a fallback retry (overestimate refunded). No shape change — description-only.

## mcpscraper-memory-sdk 0.11.3 / mcpscraper-sdk 0.12.2 / Python SDKs 0.9.2 / mcpscraper-cli 0.9.2
- Regenerated the direct Memory and unified 159-tool Node, Python, CLI, and cURL bindings against mcp-memory 1.9.1 and MCP Scraper 0.21.2.
- Added current paid-plan scheduling access and machine-readable denial fields to the generated scheduled-action models while retaining the shared 75-Credit base charge and 1.5-times OpenRouter agent-usage policy.
- Reframed the legacy schedule entitlement operation as admin credential provisioning and historical-row recovery; its former enablement and quota inputs are now optional migration-only values.
- Removed the obsolete generated `not_enabled` / scheduling-subscription denial description from Python `create_scheduled_action`; creation now reports the current machine-readable plan or Credit denial returned by the live service.

## mcpscraper-memory-sdk 0.11.2 / mcpscraper-sdk 0.12.1 / Python SDKs 0.9.1 / mcpscraper-cli 0.9.1
- Regenerated every Node, Python, CLI, and cURL binding from the 159-tool MCP Scraper 0.21.0 contract and the live 87-tool mcp-memory 1.9.0 contract.
- Replaced the old Scheduled Actions subscription contract with the unified policy: 75 Credits per started run, plus agent model usage at 1.5 times OpenRouter's actual reported cost.
- Corrected public Credit-rate metadata to the production conversion of 100 milli-Credits per Credit and synchronized the documented scraper, browser, social, transcription, review, and video-analysis rates.
- Documented current integration charging accurately: OAuth connect and reconnect have no extra Credit cost; direct connected-service reads, enabled actions, and exports have no separate connection-operation debit; scheduled and separately metered tool work retain their published prices.

## mcpscraper-memory-sdk 0.11.1 / mcpscraper-sdk 0.12.0 / Python SDKs 0.9.0 / mcpscraper-cli 0.9.0
- Added the typed `web.checkSiteExport` / `web.check_site_export` binding — polls a background `extract_site`/`audit_site` job and returns `bundleUrl`/`bundleBytes` once the export zip is ready.
- `extract_site`/`audit_site` requests gain `downloadImages` — downloads every discovered image as a real file into the export bundle (under `images/<page>/`), not just image URLs/stats. OFF by default; implies `background` regardless of the `background` flag since a whole-site image download is too slow to run inline. Capped at 20 images/page and 500/site.
- Regenerated the unified Node, Python, CLI, and cURL surfaces from the 159-tool MCP Scraper 0.20.0 contract.
- Fixed a stale nested `node_modules/mcpscraper-memory-sdk` copy in `packages/scraper` that was shadowing the correct hoisted workspace version — this was also the actual root cause of the previously-flagged `meta_ad_creative_media` parity gap, not a separate bug.

## mcpscraper-memory-sdk 0.11.0
- Added the typed `memory.bulkDeleteNotes` binding — deletes notes in one vault matching ANDed column filters (path/title/kind/source/captured_at/created_at/updated_at/revision, with a right-anchored `prefix` op alongside `eq`/`neq`/`gt`/`gte`/`lt`/`lte`/`like`/`in`) plus an optional ORed tag match. Defaults to a dry-run preview (match count + up to 20 sample notes); `dryRun: false` is required to actually delete. Verified against mcp-memory 1.8.1.

## mcpscraper-memory-sdk 0.10.0 / mcpscraper-sdk 0.11.0 / Python SDKs 0.8.0 / mcpscraper-cli 0.8.0
- Added the typed `connections.metaAdCreativeMedia` / `connections.meta_ad_creative_media` binding for connected Meta ad images, videos, organic-post resolution, transcription handoff, and frame-analysis handoff.
- Preserved full MCP content results with `callToolResult` in Node and `call_tool_result` in Python so native image, audio, and embedded-resource blocks are available to SDK callers without breaking legacy parsed calls.
- Made the CLI save inline MCP media blocks to private local files and print safe paths/metadata instead of base64 payloads.
- Regenerated Node, Python, CLI, and cURL bindings from the 158-tool MCP Scraper 0.19.0 contract.

## mcpscraper-memory-sdk 0.9.0 / mcpscraper-sdk 0.10.0 / Python SDKs 0.7.0 / mcpscraper-cli 0.7.0
- Regenerated all Node, Python, CLI, and cURL bindings from the 157-tool MCP Scraper contract for the Meta media-buying release.
- Added `meta_ads_insights` to `connections.exportConnectedServiceData` / `connections.export_connected_service_data` for bounded daily account, campaign, ad-set, and ad reporting with inline-or-private-artifact delivery and resumable continuations.
- Added permission-aware connection inventory fields: verified `grantedPermissions`, `permissionVerification`, and per-tool `toolCapabilities` with required and missing OAuth grants. Unavailable tools remain discoverable in the inventory but are excluded from callable read/action lists.
- Expanded `describeServiceConnectionTool` / `describe_service_connection_tool` with exact required and missing permissions plus permission-specific blocked reasons, keeping the generated SDK aligned with the standalone MCP protocol surface outside Mastra.

## mcpscraper-memory-sdk 0.7.0 / mcpscraper-sdk 0.8.0 / Python SDKs 0.5.0 / mcpscraper-cli 0.5.0
- Regenerated the unified Node, Python, CLI, and cURL surfaces from the 156-tool MCP Scraper manifest: 71 MCP Scraper tools plus 85 mirrored memory tools.
- Added typed `connections.describeServiceConnectionTool` / `connections.describe_service_connection_tool` bindings so clients can discover the exact input schema and read/action classification for provider-native connected-service tools before calling them.
- Expanded connected-data exports to Resend with `resend_data`, `resend_emails`, `resend_received_emails`, `resend_logs`, `resend_contacts`, `resend_broadcasts`, and `resend_templates` datasets, including typed continuation and output enums.
- Expanded connection results with credential `transport`, provider/reconnect metadata, and permanently blocked administrative tool names without exposing credentials.
- Raised deterministic parity and package tests to require exact 156/156 tool-name and binding coverage across every generated surface.

## mcpscraper-memory-sdk 0.6.0 / mcpscraper-sdk 0.7.0 / Python SDKs 0.4.0 / mcpscraper-cli 0.4.0
- Regenerated the unified Node, Python, CLI, and cURL surfaces from the mcp-scraper `0.14.0` 155-tool manifest.
- Added typed `connections.exportConnectedServiceData` / `connections.export_connected_service_data` bindings for bounded Gmail, Google Calendar, and Zoom range exports with inline-or-private-artifact delivery and resumable continuations.
- Added typed `connections.renewConnectedDataDownload` / `connections.renew_connected_data_download` bindings for refreshing expiring private artifact download URLs.
- Added manifest-derived output contracts across the unified SDK so connected-data exports and all other schema-backed tools return generated TypeScript/Python output types instead of `unknown` or empty models.
- Updated the provider-neutral connection descriptions for GitHub's 27 reads and 20 gated actions; the top-level MCP catalog remains 155 tools.
- Raised deterministic parity and package tests to require exact 155/155 tool-name and binding coverage.

## mcpscraper-memory-sdk 0.5.0
- Added typed `executionMode` support for scheduled actions: create accepts `agent` or `connection_sync` (defaulting to `agent`), returns the stored mode, and list exposes the mode for every action. Aligned with the mcp-memory 1.8.0 scheduling contract.

## mcpscraper-memory-sdk 0.4.0 / mcpscraper-sdk 0.6.0 / Python SDKs 0.3.0 / mcpscraper-cli 0.3.0
- Regenerated the unified contract and every Node, Python, CLI, and cURL binding for all 153 live MCP tools.
- Added the connected-service surface: list and read tenant-owned OAuth connections, run explicitly allowlisted gated actions, send through Slack/Gmail/Calendar/Zoom, and bind exact connection tools to scheduled actions.
- Refreshed the direct Memory contract from 85 to 86 tools, adding schedule-default configuration and current scheduled-action/video schemas.
- Updated deterministic parity gates from 145 to 153 tools. Verified against mcp-scraper `0.11.0`.

## mcpscraper-sdk 0.5.0
- Added the `issues` value to `extractSite`'s `formats` enum and the resulting nullable `seoAudit` response object (31-key issues map, `linkSummary` internal/external link report, `pageMetrics`), reflecting mcp-scraper's new site-wide SEO audit.
- Added the nullable `imageAudit` response object (`rows` + `summary`) to `extractSite`; `formats: ["images"]` now performs the image audit on the synchronous path too (previously background-only).
- Added `inSitemap` (boolean|null) to `extractSite` page objects and `sitemapUrls` to its `spider` object; documented the background job's `seo-audit.json` artifact and `inSitemap` in `pages.jsonl` rows on `getExtractSiteStatus`.
- Contract bumped to 1.2.0 (additive only). Verified against mcp-scraper `0.8.0`.

## mcpscraper-memory-sdk 0.3.0 / mcpscraper-sdk 0.4.0 / Python SDKs 0.2.0 / mcpscraper-cli 0.2.0
- Added one canonical live-derived `contracts/mcp.tools.json` contract for all 145 unified MCP tools.
- Added generated, typed `McpToolsClient` namespaces with all 145 tools to both Node packages and both Python packages.
- Added `ScraperClient.tools` in Node and Python while preserving REST convenience APIs and direct 85-tool Memory clients.
- Added universal CLI discovery and invocation through `tools list`, `tools describe`, and `tools call`; all 145 wire names are reachable.
- Added a generated complete cURL catalog and deterministic live/Node/Python/CLI/cURL 145/145 release gates.
- Corrected the public REST operation count from 40 to 43.

## mcpscraper-cli 0.1.1
- Fixed npm-installed CLI execution by resolving the `.bin` symlink before checking the module entrypoint.
- Published the public CLI against `mcpscraper-sdk@0.3.0`.
- Removed the redundant direct memory SDK dependency; memory commands route through `mcpscraper-sdk`.
- Corrected Python installation documentation to use working GitHub source-package URLs until PyPI publishing is configured.

## mcpscraper-memory-sdk 0.2.0
- Expanded the generated client from 74 to 85 live memory tools.
- Added governed capture (`prepareMemoryWrite`, `validateMemoryWrite`, `memoryCapture`), canonical tag operations, vault contracts/routing, and memory graph backlinks/universe/path namespaces.
- Updated `libraryIngestTool` and `putTool` types to the live schemas from `mcpscraper-memory-tools@1.2.0` and verified against mcp-memory `1.6.0`.

## mcpscraper-sdk 0.3.0
- Updated `client.memoryTools` to the complete 85-tool contract and added typed `tags` and `graph` namespaces through `mcpscraper-memory-sdk@0.2.0`.

## mcpscraper-sdk 0.2.0
- Added `depositToVault`/`vaultName` to `extractUrl` and the `memory` response field (`VaultDepositResult`), reflecting mcp-scraper's scrape-to-vault feature.
- Added `POST /memory/mcp-call` to the contract and `client.memoryTools.*` to the SDK — all 74 memory.mcpscraper.dev tools, callable with only a scraper API key (reuses `mcpscraper-memory-sdk`'s generated namespace classes as a workspace dependency; no code duplicated).
- Verified against mcp-scraper `main` as of commit `b04db11` ("merge mcp-memory's 74 tools into the unified MCP surface") and `mcpscraper-memory-tools@1.1.0` (confirmed exact 74/74 tool-name parity against `contracts/memory.tools.json` — no changes needed there).
- `mcp-scraper-scheduler` (the new cron/automation worker mcp-memory's scheduling engine moved to) has no public API surface — confirmed via its own landing page copy — and is out of scope for this SDK.

[0.76.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.75.0...v0.76.0
[0.75.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.74.0...v0.75.0
[Unreleased]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.78.0...HEAD
[0.78.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.77.0...v0.78.0
[0.76.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.76.0...v0.76.1
[0.61.9]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.8...v0.61.9
[0.61.8]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.7...v0.61.8
[0.61.7]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.6...v0.61.7
[0.61.6]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.5...v0.61.6
[0.61.5]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.4...v0.61.5
[0.61.4]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.3...v0.61.4
[0.61.3]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.2...v0.61.3
[0.61.2]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.1...v0.61.2
[0.61.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.61.0...v0.61.1
[0.61.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.60.0...v0.61.0
[0.56.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.55.1...v0.56.0
[0.55.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.55.0...v0.55.1
[0.54.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.53.1...v0.54.0
[0.53.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.53.0...v0.53.1
[0.53.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.52.0...v0.53.0
[0.52.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.51.0...v0.52.0
[0.51.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.50.1...v0.51.0
[0.50.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.50.0...v0.50.1
[0.50.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.49.1...v0.50.0
[0.49.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.49.0...v0.49.1
[0.49.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.48.1...v0.49.0
[0.48.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.48.0...v0.48.1
[0.48.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.47.0...v0.48.0
[0.47.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.46.0...v0.47.0
[0.43.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.42.0...v0.43.0

[0.54.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.54.0...v0.54.1

[0.55.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.54.1...v0.55.0

[0.56.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.56.0...v0.56.1

[0.57.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.56.1...v0.57.0

[0.58.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.57.0...v0.58.0

[0.58.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.58.0...v0.58.1

[0.59.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.58.1...v0.59.0

[0.59.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.59.0...v0.59.1

[0.59.2]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.59.1...v0.59.2
[0.59.3]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.59.2...v0.59.3
[0.59.4]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.59.3...v0.59.4
[0.59.5]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.59.4...v0.59.5
[0.60.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.59.5...v0.60.0

[0.68.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.67.0...v0.68.0
[0.69.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.68.0...v0.69.0
[0.73.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.72.0...v0.73.0
[0.71.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.70.0...v0.71.0
[0.70.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.69.0...v0.70.0
[0.77.0]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.76.1...v0.77.0
[Memory Python 0.72.1]: https://github.com/VilovietaSEO/mcpscraper-sdk/compare/v0.77.0...memory-python-v0.72.1
