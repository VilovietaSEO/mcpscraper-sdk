# All 469 MCP tools with cURL

This catalog is generated from `contracts/mcp.tools.json`. Every listed tool is callable through the same JSON-RPC endpoint with an `MCP_SCRAPER_API_KEY`.

## List all tools

```bash
curl --retry 3 --retry-all-errors --retry-delay 1 https://mcpscraper.dev/mcp \
  -H "mcp-protocol-version: 2026-07-28" \
  -H "mcp-method: tools/list" \
  -H "x-api-key: $MCP_SCRAPER_API_KEY" \
  -H "content-type: application/json" \
  -H "accept: application/json, text/event-stream" \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientCapabilities":{},"io.modelcontextprotocol/clientInfo":{"name":"curl","version":"1"}}}}'
```

## Call any tool

Set `TOOL_NAME` and `TOOL_ARGS` to any entry below:

```bash
TOOL_NAME="memory-search"
TOOL_ARGS='{"query":"vault routing"}'

jq -n --arg name "$TOOL_NAME" --argjson args "$TOOL_ARGS" \
  '{jsonrpc:"2.0",id:1,method:"tools/call",params:{name:$name,arguments:$args,_meta:{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientCapabilities":{},"io.modelcontextprotocol/clientInfo":{"name":"curl","version":"1"}}}}' \
  | curl https://mcpscraper.dev/mcp \
      -H "mcp-protocol-version: 2026-07-28" \
      -H "mcp-method: tools/call" \
      -H "mcp-name: $TOOL_NAME" \
      -H "x-api-key: $MCP_SCRAPER_API_KEY" \
      -H "content-type: application/json" \
      -H "accept: application/json, text/event-stream" \
      --data-binary @-
```

## Bulk connected-data export

Fetch a bounded Gmail, Google Calendar, Google Search Console, Zoom, Meta Marketing, or Resend range in one call. Provider pagination happens server-side; large results become private downloadable artifacts. Search Console supports `search_console_performance` across every accessible property. Meta supports `meta_ads_insights` for daily account, campaign, ad-set, and ad reporting across connected ad accounts. Resend supports the aggregate `resend_data` dataset plus sent mail, received mail, logs, contacts, broadcasts, and templates individually.

```bash
jq -n --arg connectionId "$CONNECTION_ID" \
  '{jsonrpc:"2.0",id:1,method:"tools/call",params:{_meta:{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientCapabilities":{},"io.modelcontextprotocol/clientInfo":{"name":"curl","version":"1"}},name:"export_connected_service_data",arguments:{connectionId:$connectionId,dataset:"emails",lastDays:7}}}' \
  | curl https://mcpscraper.dev/mcp \
      -H "mcp-protocol-version: 2026-07-28" \
      -H "mcp-method: tools/call" \
      -H "mcp-name: export_connected_service_data" \
      -H "x-api-key: $MCP_SCRAPER_API_KEY" \
      -H "content-type: application/json" \
      -H "accept: application/json, text/event-stream" \
      --data-binary @-
```

For a fresh Search Console API extract, set `dataset` to `search_console_performance` and choose the requested range with `lastDays` or `from`/`to`. For previously imported connected data, get the connection `tableName` from `list_service_connections`, inspect/filter it with `table-describe` and `table-query`, or call `export_search_console_table_data` for a private filtered JSONL artifact.

If a signed artifact URL expires, call `renew_connected_data_download` with the returned `artifactId`. If an export is partial, pass its complete `continuation` object unchanged on the next export call.

## Complete Gmail workflow

The selection receipt is immutable. Keep `selectionId`, `selectionSha256`, and `count` together, then reuse that exact receipt for preview/export or a reviewed Memory import. `gmail_import_status` only observes progress; call `gmail_import_to_memory` again with the same idempotency key when `nextAction` says to resume.

```bash
CONNECTION_ID="gmail_connection_id"
QUERY='has:attachment newer_than:30d'

call_tool() {
  jq -n --arg name "$1" --argjson args "$2" \
    '{jsonrpc:"2.0",id:1,method:"tools/call",params:{name:$name,arguments:$args,_meta:{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientCapabilities":{},"io.modelcontextprotocol/clientInfo":{"name":"curl","version":"1"}}}}' \
  | curl -sS https://mcpscraper.dev/mcp \
      -H "mcp-protocol-version: 2026-07-28" \
      -H "mcp-method: tools/call" \
      -H "mcp-name: $1" \
      -H "x-api-key: $MCP_SCRAPER_API_KEY" \
      -H "content-type: application/json" \
      -H "accept: application/json, text/event-stream" \
      --data-binary @-
}

SEARCH=$(call_tool gmail_search_messages "$(jq -n --arg connectionId "$CONNECTION_ID" --arg query "$QUERY" '{connectionId:$connectionId,query:$query,limit:25}')")
SELECTION=$(call_tool gmail_prepare_selection "$(jq -n --arg connectionId "$CONNECTION_ID" --arg query "$QUERY" '{connectionId:$connectionId,purpose:"memory_import",source:{kind:"query",query:$query}}')")
# Parse the JSON tool result for selectionId, selectionSha256, and count before continuing.
# Prepare the reviewed route and attachment plan, then call gmail_import_to_memory with one stable idempotencyKey.
# If the result requests continuation, call gmail_import_to_memory again with the same importPlanId and key.
# Call gmail_import_status with the returned ingestId until its status is terminal.
```

A complete runnable Node example, including attachment preservation and resume/status handling, is checked in at `examples/gmail-complete-workflow.mjs`.

## Reversible Gmail bulk management

Use `gmail_prepare_selection` with `purpose:"mailbox_action"`, review its exact receipt, then call `gmail_bulk_manage_messages` with the unchanged receipt and a stable idempotency key. A runnable label add/remove example is checked in at `examples/gmail-bulk-manage.mjs`.

> **Permanent delete is separate and irreversible.** `gmail_bulk_delete_messages` requires the unchanged selection receipt, an idempotency key, and `confirmPermanentDelete:true`. Never use it for cleanup unless every selected message was created specifically as a disposable fixture.

## Complete catalog (469)

## access

- `access-accept-share` — Accept Shared Note
- `access-approve-sender` — Approve Sender
- `access-decline-share` — Decline Shared Note
- `access-inbox-settings` — Inbox Settings
- `access-invite-account` — Invite To Account
- `access-list-approved-senders` — List Approved Senders
- `access-list-keys` — List API Keys
- `access-note-inbox` — Note Inbox
- `access-remove-approved-sender` — Remove Approved Sender
- `access-revoke-key` — Revoke API Key
- `access-revoke-share` — Revoke Note Share
- `access-share-note` — Share Note
- `access-share-vault` — Share Vault Entitlement
- `access-swap-vault` — Swap Active Vault
- `access-switch-account` — Switch Active Account
- `access-unlink-share` — Unlink Shared Note
- `get-chat-link` — Get Chat Link
- `get-vault-app-link` — Get Vault App Link
- `revoke-chat-link` — Revoke Chat Link
- `revoke-vault-app-link` — Revoke Vault App Link
- `set-agent-identity` — Set Agent Identity

## vaults

- `add-vault` — Add Vault
- `create-secure-vault` — Create Secure Vault
- `delete-vault` — Delete Vault
- `get-vault-contract` — Get Vault Contract
- `list-shared-with-me` — List Shared With Me
- `list-vaults` — List Vaults
- `provision-defaults` — Provision Default Vaults
- `route-memory` — Route Memory

## other

- `ai_visibility_report_guide` — AI Visibility Report Guide
- `create_ai_visibility_report` — Create AI Visibility Report
- `extract_url_status` — Check Durable Single URL Extract
- `harvest_paa_start` — Start Durable Google PAA Harvest
- `harvest_paa_status` — Check Durable Google PAA Harvest
- `search_serp_status` — Check Durable Google SERP Lookup
- `tiktok_video_transcribe` — TikTok Video Transcription

## amazon

- `amazon_bestsellers` — Amazon Best Sellers
- `amazon_deals` — Amazon Deals
- `amazon_offers` — Amazon Product Offers
- `amazon_product` — Amazon Product Details
- `amazon_products_by_asin` — Amazon Products by ASIN
- `amazon_reviews` — Amazon Product Reviews
- `amazon_search` — Amazon Product Search
- `amazon_seller` — Amazon Seller Profile
- `amazon_seller_products` — Amazon Seller Storefront

## analytics

- `analytics_apply_site_setup` — Apply X-Ray Site Setup
- `analytics_archive_event_definition` — Archive Browser Event Definition
- `analytics_commit_crm_import` — Commit CRM CSV Import
- `analytics_create_activation_destination` — Create Ad Activation Destination
- `analytics_create_campaign_link` — Create Campaign Link
- `analytics_create_conversion_rule` — Create Conversion Rule
- `analytics_create_event_definition` — Create Browser Event Definition
- `analytics_create_experiment` — Create X-Ray Experiment Draft
- `analytics_create_export` — Create Analytics Export
- `analytics_create_form` — Create Pixel-linked Form
- `analytics_create_funnel` — Create Lead Funnel
- `analytics_create_lead_score` — Create Lead Score
- `analytics_create_post_purchase_survey` — Create Post-Purchase Survey Draft
- `analytics_create_prediction_target` — Create Prediction Target
- `analytics_create_saved_view` — Create Saved Analytics View
- `analytics_delete_privacy_subject` — Delete Privacy Subject
- `analytics_delete_saved_view` — Delete Saved Analytics View
- `analytics_discover_activation_assets` — Discover Ad Destination Assets
- `analytics_export_crm_csv` — Export CRM CSV
- `analytics_export_google_ads_csv` — Export Google Ads CSV
- `analytics_export_meta_technical` — Export Meta Technical JSONL
- `analytics_export_privacy_subject` — Export Privacy Subject
- `analytics_get_acquisition` — Analytics Acquisition
- `analytics_get_attribution_methodology` — Get X-Ray Attribution Methodology
- `analytics_get_business_metrics` — Analytics Business Metrics
- `analytics_get_candidate_coverage` — Get Candidate Coverage
- `analytics_get_channel_breakdown` — Analytics Channel Breakdowns
- `analytics_get_consent_coverage` — Get Consent Coverage
- `analytics_get_content` — Analytics Content
- `analytics_get_conversions` — Analytics Conversions
- `analytics_get_coverage` — Get Attribution Coverage
- `analytics_get_dimensions` — Analytics Dimensions
- `analytics_get_entitlement` — Get X-Ray Pixel Access
- `analytics_get_events` — Analytics Events
- `analytics_get_experiment` — Get X-Ray Experiment
- `analytics_get_forecast` — Analytics Forecast
- `analytics_get_funnel` — Get Lead Funnel Report
- `analytics_get_health` — Analytics Pixel Health
- `analytics_get_impact_report` — Get Observed and Reported Impact
- `analytics_get_onboarding_state` — Get X-Ray Setup State
- `analytics_get_overview` — Analytics Overview
- `analytics_get_paths` — Analytics Conversion Paths
- `analytics_get_person_journey` — Get Person Journey
- `analytics_get_post_purchase_survey_report` — Get Post-Purchase Survey Report
- `analytics_get_prediction_eligibility` — Get Prediction Eligibility
- `analytics_get_session_timeline` — Get Session Timeline
- `analytics_get_timeseries` — Analytics Timeseries
- `analytics_get_view_evidence_status` — Get Provider View Evidence Status
- `analytics_get_visitor_journey` — Get Visitor Journey
- `analytics_list_activation_destinations` — List Ad Activation Destinations
- `analytics_list_activation_receipts` — List Ad Activation Receipts
- `analytics_list_campaign_links` — List Campaign Links
- `analytics_list_connections` — List X-Ray Connections
- `analytics_list_conversion_rules` — List Conversion Rules
- `analytics_list_crm_imports` — List CRM Imports
- `analytics_list_event_definitions` — List Browser Event Definitions
- `analytics_list_forms` — List Analytics Forms
- `analytics_list_funnels` — List Lead Funnels
- `analytics_list_inference_review` — List Inference Review
- `analytics_list_journeys` — List X-Ray Journeys
- `analytics_list_lead_scores` — List Lead Scores
- `analytics_list_namespace_sources` — List Identity Namespace Sources
- `analytics_list_pixels` — List Analytics Pixels
- `analytics_list_prediction_targets` — List Prediction Targets
- `analytics_list_saved_views` — List Saved Analytics Views
- `analytics_list_sessions` — List X-Ray Sessions
- `analytics_list_sites` — List Analytics Businesses
- `analytics_list_visitors` — List X-Ray Visitors
- `analytics_prepare_site_setup` — Prepare X-Ray Site Setup
- `analytics_preview_crm_import` — Preview CRM CSV Import
- `analytics_record_external_event` — Record Server Event
- `analytics_retry_activation_delivery` — Retry Ad Activation Delivery
- `analytics_save_activation_mapping` — Save Activation Event Mapping
- `analytics_set_activation_automation` — Set Activation Automation
- `analytics_set_experiment_state` — Set X-Ray Experiment State
- `analytics_set_post_purchase_survey_state` — Set Post-Purchase Survey State
- `analytics_setup_site` — Install X-Ray on a Site
- `analytics_test_activation_destination` — Test Ad Activation Destination
- `analytics_test_event_definition` — Preview Browser Event Definition
- `analytics_test_funnel` — Test Lead Funnel
- `analytics_update_event_definition` — Update Browser Event Definition
- `analytics_update_onboarding_preferences` — Update X-Ray Setup Preferences
- `analytics_validate_activation_mapping` — Validate Activation Event Mapping
- `analytics_verify_live_event_definition` — Verify Live Browser Event
- `analytics_verify_site_setup` — Verify X-Ray Site Setup
- `analytics_withdraw_consent` — Withdraw Analytics Consent

## web

- `analyze_site_similarity` — Rendered Site Content Similarity
- `archive_read` — List or Read ZIP Archive
- `audit_site` — Technical SEO Audit
- `check_site_export` — Check Site Export
- `diff_page` — Page Change Check
- `extract_site` — Multi-Page Site Content Crawl
- `extract_url` — Single URL Extract
- `map_site_urls` — Site URL Map
- `map_wayback_snapshots` — Wayback Snapshot Inventory
- `site_export_image` — Read Site Export Image
- `site_export_read` — Read Site Export Page

## artifacts

- `archive_artifact_template` — Archive Template
- `artifact_describe` — Describe Retained File
- `artifact_download` — Download Retained File
- `artifact_read` — Read Retained File
- `create_artifact_template` — Save Template
- `get_artifact_template` — Get Template
- `get_artifact_template_example` — Preview Template Example
- `list_artifact_templates` — Search Templates
- `report_artifact_read` — Read Stored Artifact
- `update_artifact_template` — Update Template

## browser

- `browser_click` — Click
- `browser_close` — Close Browser Session
- `browser_extension_delete` — Remove Browser Extension
- `browser_extension_import` — Add Browser Extension
- `browser_extension_list` — List Browser Extensions
- `browser_goto` — Navigate To URL
- `browser_list_replays` — List Replay Videos
- `browser_list_sessions` — List Browser Sessions
- `browser_locate` — Locate DOM Targets
- `browser_open` — Open Browser Session
- `browser_press` — Press Keys
- `browser_profile_connect` — Save a Site Login to a Profile
- `browser_profile_list` — List Saved Logins in a Profile
- `browser_read` — Read Page Text + Elements
- `browser_replay_annotate` — Annotate Replay MP4
- `browser_replay_download` — Download Replay MP4
- `browser_replay_mark` — Mark Replay Annotation
- `browser_replay_start` — Start Recording
- `browser_replay_stop` — Stop Recording
- `browser_screenshot` — See Page (Screenshot + Elements)
- `browser_scroll` — Scroll
- `browser_type` — Type Text

## support

- `bug_reporting` — Bug Reporting

## memory

- `bulk-delete-notes` — Bulk Delete Notes
- `delete-note` — Delete Memory Note
- `memory-export` — Export Vault
- `memory-get` — Get Memory Note
- `memory-list` — List Memory Notes
- `memory-outline` — Set Note Outline
- `memory-put` — Put Memory Note
- `memory-search` — Hybrid Smart RAG Memory Search
- `memory-suggest` — Suggest Notes (typeahead)
- `memory-upload` — Upload Document to Vault

## connections

- `call_service_connection_action` — Run Connected Service Action
- `describe_service_connection_tool` — Describe Connected Service Tool
- `export_connected_service_data` — Export Connected Service Data
- `export_search_console_table_data` — Download Filtered Search Console Table Data
- `gmail_bulk_delete_messages` — Permanently Delete Gmail Messages
- `gmail_bulk_manage_messages` — Manage Gmail Messages in Bulk
- `gmail_create_reply_draft` — Draft Gmail Reply
- `gmail_export_selection` — Export Gmail Selection
- `gmail_get_attachment` — Open Gmail Attachment
- `gmail_get_message` — Read Full Gmail Message
- `gmail_get_thread` — Read Gmail Thread
- `gmail_import_status` — Get Gmail Memory Import Status
- `gmail_import_to_memory` — Import Gmail Selection to Memory
- `gmail_prepare_memory_import` — Plan Gmail Import to Memory
- `gmail_prepare_selection` — Prepare Gmail Selection
- `gmail_search_contacts` — Search Gmail Contacts
- `gmail_search_messages` — Search Gmail Messages
- `gmail_send_message` — Send Gmail Message
- `google_calendar_create_event` — Create Calendar Event
- `import_service_connection_to_memory` — Import Connected Service Snapshot to Memory
- `list_service_connections` — List Connected Services
- `meta_ad_creative_media` — View Meta Ad Creative Media
- `read_service_connection` — Read Connected Service
- `renew_connected_data_download` — Renew Connected Data Download
- `slack_send_message` — Send Slack Message
- `test_service_connection` — Test Connected Service
- `zoom_create_meeting` — Create Zoom Meeting

## serpIntelligence

- `capture_serp_page_snapshots` — SERP Intelligence Page Snapshots
- `capture_serp_snapshot` — SERP Intelligence Snapshot

## commons

- `commons_claim_publication` — Claim Transparent Commons Publication
- `commons_delete_editorial_article` — Delete One Transparent Commons Article
- `commons_delete_publication` — Delete Transparent Commons Publication
- `commons_get_entity` — Transparent Commons Entity Lookup
- `commons_get_entity_ledger` — Transparent Commons Contribution Ledger
- `commons_get_entity_linkset` — Transparent Commons RFC 9264 Linkset
- `commons_get_proposal` — Transparent Commons Proposal Status
- `commons_get_publication` — Get Transparent Commons Publication
- `commons_host_image` — Host a Transparent Commons Image
- `commons_list_filters` — Transparent Commons List Saved Filters
- `commons_list_needs_links` — Transparent Commons Needs-Link Backlog
- `commons_list_publications` — List Transparent Commons Publications
- `commons_prepare_entity` — Transparent Commons Prepare Entity
- `commons_prepare_publication` — Prepare Transparent Commons Publication
- `commons_publish_editorial` — Publish Transparent Commons Editorial Edition
- `commons_save_filter` — Transparent Commons Saved MCP Filter
- `commons_search_entities` — Transparent Commons Entity Search
- `commons_submit_entity` — Transparent Commons Governed Entity Write
- `commons_update_editorial_article` — Edit One Transparent Commons Article
- `commons_validate_entity` — Transparent Commons Validate Entity
- `commons_validate_publication` — Validate Transparent Commons Publication

## storage

- `cost-usage` — Cost & Usage
- `storage-usage` — Storage Usage

## editorial

- `create_editorial_reading_room` — Create Editorial Reading Room
- `editorial_reading_room_guide` — Editorial Reading Room Guide
- `renew_editorial_reading_room_download` — Renew Editorial Reading Room Download

## channels

- `create-channel` — Create Channel
- `get-message-note` — Get Message Attachment
- `list-channel-members` — List Channel Members
- `list-channel-messages` — List Channel Messages
- `my-mentions` — My Mentions
- `poll-channel` — Poll Channel
- `post-message` — Post Message
- `react-message` — React To Message
- `remove-channel-member` — Remove Channel Member
- `reply-message` — Reply To Message

## webhooks

- `create-webhook` — Create Webhook
- `list-webhooks` — List Webhooks
- `revoke-webhook` — Revoke Webhook

## billing

- `credits_info` — MCP Scraper Credits & Costs

## crm

- `crm-activity-append` — Append CRM Activity
- `crm-counterpart-apply` — Apply CRM Counterpart Link
- `crm-counterpart-preview` — Preview CRM Counterpart Link
- `crm-deal-transition` — Transition CRM Deal
- `crm-deal-upsert` — Upsert CRM Deal
- `crm-duplicate-search` — Search CRM Duplicates
- `crm-form-create` — Connect Form to Vault CRM
- `crm-form-preview` — Preview Form to CRM Mapping
- `crm-form-revoke` — Disable Form to CRM Connection
- `crm-form-status` — Check Form to CRM Delivery
- `crm-import-apply` — Apply CRM Import
- `crm-import-preview` — Preview CRM Import
- `crm-merge-apply` — Apply CRM Merge
- `crm-merge-preview` — Preview CRM Merge
- `crm-organization-get` — Get CRM Organization
- `crm-organization-search` — Search CRM Organizations
- `crm-organization-upsert` — Upsert CRM Organization
- `crm-person-get` — Get CRM Person
- `crm-person-search` — Search CRM People
- `crm-person-upsert` — Upsert CRM Person
- `crm-pipeline-list` — List CRM Pipelines
- `crm-pipeline-upsert` — Upsert CRM Pipeline
- `crm-quality-list` — List CRM Quality Issues
- `crm-task-upsert` — Upsert CRM Task
- `crm-work-search` — Search CRM Work

## directory

- `directory_workflow` — Directory Workflow: Markets + Maps
- `directory_workflow_status` — Directory Workflow Status
- `get-local-sourcebook-contract` — Get Local Sourcebook Contract
- `list-local-sourcebook-tags` — List Local Sourcebook Tags
- `local_sourcebook_refresh` — Refresh a Local Sourcebook Listing
- `local_sourcebook_submission_status` — Local Sourcebook Submission Status
- `local-sourcebook-capture` — Capture Governed Local Sourcebook Listing
- `location_markets` — Hosted US Markets + ZIP Groups
- `prepare-local-sourcebook-write` — Prepare Local Sourcebook Write
- `resolve-local-sourcebook-tags` — Resolve Local Sourcebook Tags
- `validate-local-sourcebook-write` — Validate Local Sourcebook Write

## facebook

- `facebook_ad_search` — Facebook Ad Library Search
- `facebook_ad_transcribe` — Facebook Ad Transcription
- `facebook_page_intel` — Facebook Advertiser Ad Intel
- `facebook_reels_inventory` — Facebook Profile Reel URL Inventory
- `facebook_video_transcribe` — Facebook Organic Video Transcription

## facts

- `fact-history` — Fact History
- `record-fact` — Record Fact

## reviews

- `g2_reviews` — G2 Review Harvest
- `trustpilot_reviews` — Trustpilot Review Harvest

## googleAds

- `google_ads_page_intel` — Google Ads Advertiser Intel
- `google_ads_search` — Google Ads Transparency Search
- `google_ads_transcribe` — Google Ad Video Transcription

## search

- `harvest_paa` — Google PAA + SERP Harvest
- `news_search` — Google News Search
- `search_serp` — Google SERP Lookup
- `serp_identity_create` — Create and Take Over Persistent SERP Identity
- `serp_identity_delete` — Delete Persistent SERP Identity
- `serp_identity_list` — List Persistent SERP Identities

## images

- `image_asset_delete` — Delete Image Asset
- `image_asset_get` — Get Image Asset
- `image_asset_list` — List Image Assets
- `image_asset_move` — Move Image Asset
- `image_asset_save` — Save Image Asset
- `image_asset_search` — Search Image Assets
- `image_folder_create` — Create Image Folder
- `image_folder_list` — List Image Folders
- `image_project_create` — Create Image Project
- `image_project_list` — List Image Projects

## instagram

- `instagram_account_about` — Instagram About This Account
- `instagram_audio_reels` — Instagram Reels by Audio
- `instagram_basic_profile` — Instagram Basic Profile
- `instagram_comment_likers` — Instagram Comment Likers
- `instagram_comment_replies` — Instagram Comment Replies
- `instagram_embed` — Instagram Profile Embed
- `instagram_followers` — Instagram Followers
- `instagram_following` — Instagram Following
- `instagram_hashtag_analytics` — Instagram Hashtag Analytics
- `instagram_hashtag_recent_posts` — Instagram Hashtag Recent Posts
- `instagram_hashtag_top_posts` — Instagram Hashtag Top Posts
- `instagram_highlight_detail` — Instagram Highlight Detail
- `instagram_location_details` — Instagram Location Details
- `instagram_location_posts` — Instagram Location Posts
- `instagram_media_download` — Instagram Post/Reel Media Download
- `instagram_media_transcript` — Instagram Media Transcript
- `instagram_post` — Instagram Post
- `instagram_post_comments` — Instagram Post Comments
- `instagram_post_likers` — Instagram Post Likers
- `instagram_profile_contact` — Instagram Profile Contact Info
- `instagram_profile_content` — Instagram Profile Content Discovery
- `instagram_profile_details` — Instagram Profile
- `instagram_reel_transcript` — Instagram Reel Transcript
- `instagram_reels_search` — Instagram Reels Search
- `instagram_search` — Instagram Search
- `instagram_search_audio` — Instagram Audio Search
- `instagram_search_followers` — Instagram Search Followers
- `instagram_search_following` — Instagram Search Following
- `instagram_search_hashtag` — Instagram Hashtag Search
- `instagram_search_locations` — Instagram Location Search
- `instagram_search_profiles` — Instagram Profile Search
- `instagram_search_profiles_contact` — Instagram Profile Search with Contact
- `instagram_similar_profiles` — Instagram Similar Profiles
- `instagram_stories_full` — Instagram Stories (full)
- `instagram_stories_thin` — Instagram Stories (basic)
- `instagram_story` — Instagram Story
- `instagram_suggested_profiles` — Instagram Suggested Profiles
- `instagram_tagged_posts` — Instagram Tagged Posts
- `instagram_trending_reels` — Instagram Trending Reels
- `instagram_user_highlights` — Instagram User Highlights
- `instagram_user_posts` — Instagram User Posts
- `instagram_user_reels` — Instagram User Reels
- `instagram_user_reels_logged_in` — Instagram User Reels (Logged In)
- `instagram_user_reposts` — Instagram User Reposts
- `instagram_web_reels_search` — Instagram Reels Web Search

## leads

- `lead_list_enrich` — Enrich a Lead List
- `lead_list_enrich_status` — Lead List Enrichment Status
- `lead_list_import` — Import a Lead List
- `lead_list_upload_start` — Upload a Lead List

## leadLists

- `lead_list_enrich_cancel` — Cancel Lead List Enrichment

## library

- `library-ingest` — Library Ingest

## linkedin

- `linkedin_ad` — LinkedIn Ad Details
- `linkedin_ads` — LinkedIn Ads Library
- `linkedin_ads_search` — LinkedIn Ad Search
- `linkedin_article` — LinkedIn Article
- `linkedin_comment_reactions` — LinkedIn Comment Reactions
- `linkedin_comment_replies` — LinkedIn Comment Replies
- `linkedin_company` — LinkedIn Company
- `linkedin_company_employees` — LinkedIn Company Employees
- `linkedin_company_posts` — LinkedIn Company Posts
- `linkedin_company_posts_thin` — LinkedIn Company Posts (basic)
- `linkedin_company_thin` — LinkedIn Company (basic)
- `linkedin_email` — LinkedIn Email Finder
- `linkedin_group` — LinkedIn Group
- `linkedin_group_posts` — LinkedIn Group Posts
- `linkedin_job` — LinkedIn Job
- `linkedin_jobs` — LinkedIn Jobs
- `linkedin_jobs_thin` — LinkedIn Jobs (index)
- `linkedin_post` — LinkedIn Post
- `linkedin_post_comments` — LinkedIn Post Comments
- `linkedin_post_reactions` — LinkedIn Post Reactions
- `linkedin_post_transcript` — LinkedIn Post Transcript
- `linkedin_profile` — LinkedIn Profile
- `linkedin_profile_comments` — LinkedIn Profile Comments
- `linkedin_profile_posts_full` — LinkedIn Profile Posts (full)
- `linkedin_profile_posts_thin` — LinkedIn Profile Posts (basic)
- `linkedin_profile_reactions` — LinkedIn Profile Reactions
- `linkedin_profile_thin` — LinkedIn Profile (basic)
- `linkedin_search_companies` — LinkedIn Company Search
- `linkedin_search_groups` — LinkedIn Group Search
- `linkedin_search_leads` — LinkedIn Sales Navigator Lead Search
- `linkedin_search_posts` — LinkedIn Post Search
- `linkedin_search_posts_full` — LinkedIn Post Search (full)
- `linkedin_search_profiles` — LinkedIn Profile Search
- `linkedin_search_profiles_email` — LinkedIn Profile Search + Email
- `linkedin_search_profiles_thin` — LinkedIn Profile Search (basic)
- `linkedin_search_services` — LinkedIn Service Provider Search

## tags

- `list-memory-tags` — List Memory Tags
- `merge-memory-tags` — Merge Memory Tags
- `resolve-memory-tags` — Resolve Memory Tags
- `upsert-memory-tag` — Upsert Memory Tag

## maps

- `maps_place_intel` — Google Maps Business Profile Details
- `maps_place_resume` — Resume Google Maps Place Run
- `maps_place_status` — Google Maps Place Run Status
- `maps_search` — Google Maps Business Search

## graph

- `memory-backlinks` — Memory Backlinks
- `memory-graph-path` — Memory Graph Path
- `memory-graph-universe` — Memory Graph Universe

## capture

- `memory-capture` — Capture Governed Memory
- `memory-questions` — Daily Memory Questions
- `prepare-memory-write` — Prepare Memory Write
- `validate-memory-write` — Validate Memory Write

## workflows

- `query_fanout_workflow` — Capture AI Search Fan-Out
- `rank_tracker_workflow` — Rank Tracker Blueprint Builder
- `workflow_artifact_read` — Read Workflow Artifact
- `workflow_list` — Workflow Catalog
- `workflow_run` — Run Workflow
- `workflow_status` — Workflow Status
- `workflow_step` — Advance Workflow Step
- `workflow_suggest` — Workflow Intent Router

## reddit

- `reddit_thread` — Reddit Thread + Comments
- `reddit_trending` — Reddit Trending

## research

- `research-organization-capture` — Capture Research Organization
- `research-organization-get` — Get Research Organization
- `research-organization-search` — Search Research Organizations
- `research-person-capture` — Capture Research Person
- `research-person-get` — Get Research Person
- `research-person-search` — Search Research People

## tables

- `table-create` — Create Table
- `table-delete-rows` — Delete Table Rows
- `table-describe` — Describe Table
- `table-drop` — Drop Table
- `table-insert-rows` — Insert Table Rows
- `table-list` — List Tables
- `table-query` — Query Table

## recall

- `temporal-recall` — Temporal Memory Recall

## twitter

- `twitter_article` — X Article
- `twitter_community` — X Community
- `twitter_community_tweets` — X Community Posts
- `twitter_followers` — X Followers
- `twitter_following` — X Following
- `twitter_profile` — X Profile
- `twitter_replies` — X Post Replies
- `twitter_search` — X Search
- `twitter_search_communities` — X Community Search
- `twitter_search_users` — X User Search
- `twitter_thread` — X Post Thread
- `twitter_trends` — X Trends
- `twitter_tweet` — X Post
- `twitter_tweet_transcript` — X Post Transcript
- `twitter_user_posts` — X User Posts
- `twitter_user_tweets` — X User Posts and Replies

## video

- `video_frame_analysis` — Video Breakdown (frame-by-frame + transcript)
- `video_frame_analysis_status` — Video Breakdown Status
- `video-analyze-start` — Start Video Breakdown
- `video-analyze-status` — Video Breakdown Status

## youtube

- `youtube_harvest` — YouTube Video Harvest
- `youtube_transcribe` — YouTube Transcription

## zillow

- `zillow_agent` — Zillow Agent Profile
- `zillow_property` — Zillow Property Details
- `zillow_search` — Zillow Listing Search
