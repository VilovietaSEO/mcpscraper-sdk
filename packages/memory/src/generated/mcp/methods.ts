export type McpToolCallFn = (name: string, args: unknown) => Promise<unknown>

import * as AccessAcceptShare from './tools/access-accept-share.js'
import * as AccessApproveSender from './tools/access-approve-sender.js'
import * as AccessDeclineShare from './tools/access-decline-share.js'
import * as AccessInboxSettings from './tools/access-inbox-settings.js'
import * as AccessInviteAccount from './tools/access-invite-account.js'
import * as AccessListApprovedSenders from './tools/access-list-approved-senders.js'
import * as AccessListKeys from './tools/access-list-keys.js'
import * as AccessNoteInbox from './tools/access-note-inbox.js'
import * as AccessRemoveApprovedSender from './tools/access-remove-approved-sender.js'
import * as AccessRevokeKey from './tools/access-revoke-key.js'
import * as AccessRevokeShare from './tools/access-revoke-share.js'
import * as AccessShareNote from './tools/access-share-note.js'
import * as AccessShareVault from './tools/access-share-vault.js'
import * as AccessSwapVault from './tools/access-swap-vault.js'
import * as AccessSwitchAccount from './tools/access-switch-account.js'
import * as AccessUnlinkShare from './tools/access-unlink-share.js'
import * as AccessGetChatLink from './tools/get-chat-link.js'
import * as AccessGetVaultAppLink from './tools/get-vault-app-link.js'
import * as AccessRevokeChatLink from './tools/revoke-chat-link.js'
import * as AccessRevokeVaultAppLink from './tools/revoke-vault-app-link.js'
import * as AccessSetAgentIdentity from './tools/set-agent-identity.js'
import * as VaultsAddVault from './tools/add-vault.js'
import * as VaultsCreateSecureVault from './tools/create-secure-vault.js'
import * as VaultsDeleteVault from './tools/delete-vault.js'
import * as VaultsGetVaultContract from './tools/get-vault-contract.js'
import * as VaultsListSharedWithMe from './tools/list-shared-with-me.js'
import * as VaultsListVaults from './tools/list-vaults.js'
import * as VaultsProvisionDefaults from './tools/provision-defaults.js'
import * as VaultsRouteMemory from './tools/route-memory.js'
import * as OtherAiVisibilityReportGuide from './tools/ai_visibility_report_guide.js'
import * as OtherCreateAiVisibilityReport from './tools/create_ai_visibility_report.js'
import * as OtherExtractUrlStatus from './tools/extract_url_status.js'
import * as OtherHarvestPaaStart from './tools/harvest_paa_start.js'
import * as OtherHarvestPaaStatus from './tools/harvest_paa_status.js'
import * as OtherSearchSerpStatus from './tools/search_serp_status.js'
import * as OtherTiktokVideoTranscribe from './tools/tiktok_video_transcribe.js'
import * as AmazonBestsellers from './tools/amazon_bestsellers.js'
import * as AmazonDeals from './tools/amazon_deals.js'
import * as AmazonOffers from './tools/amazon_offers.js'
import * as AmazonProduct from './tools/amazon_product.js'
import * as AmazonProductsByAsin from './tools/amazon_products_by_asin.js'
import * as AmazonReviews from './tools/amazon_reviews.js'
import * as AmazonSearch from './tools/amazon_search.js'
import * as AmazonSeller from './tools/amazon_seller.js'
import * as AmazonSellerProducts from './tools/amazon_seller_products.js'
import * as AnalyticsApplySiteSetup from './tools/analytics_apply_site_setup.js'
import * as AnalyticsArchiveEventDefinition from './tools/analytics_archive_event_definition.js'
import * as AnalyticsCommitCrmImport from './tools/analytics_commit_crm_import.js'
import * as AnalyticsCreateActivationDestination from './tools/analytics_create_activation_destination.js'
import * as AnalyticsCreateCampaignLink from './tools/analytics_create_campaign_link.js'
import * as AnalyticsCreateConversionRule from './tools/analytics_create_conversion_rule.js'
import * as AnalyticsCreateEventDefinition from './tools/analytics_create_event_definition.js'
import * as AnalyticsCreateExperiment from './tools/analytics_create_experiment.js'
import * as AnalyticsCreateExport from './tools/analytics_create_export.js'
import * as AnalyticsCreateForm from './tools/analytics_create_form.js'
import * as AnalyticsCreateFunnel from './tools/analytics_create_funnel.js'
import * as AnalyticsCreateLeadScore from './tools/analytics_create_lead_score.js'
import * as AnalyticsCreatePostPurchaseSurvey from './tools/analytics_create_post_purchase_survey.js'
import * as AnalyticsCreatePredictionTarget from './tools/analytics_create_prediction_target.js'
import * as AnalyticsCreateSavedView from './tools/analytics_create_saved_view.js'
import * as AnalyticsDeletePrivacySubject from './tools/analytics_delete_privacy_subject.js'
import * as AnalyticsDeleteSavedView from './tools/analytics_delete_saved_view.js'
import * as AnalyticsDiscoverActivationAssets from './tools/analytics_discover_activation_assets.js'
import * as AnalyticsExportCrmCsv from './tools/analytics_export_crm_csv.js'
import * as AnalyticsExportGoogleAdsCsv from './tools/analytics_export_google_ads_csv.js'
import * as AnalyticsExportMetaTechnical from './tools/analytics_export_meta_technical.js'
import * as AnalyticsExportPrivacySubject from './tools/analytics_export_privacy_subject.js'
import * as AnalyticsGetAcquisition from './tools/analytics_get_acquisition.js'
import * as AnalyticsGetAttributionMethodology from './tools/analytics_get_attribution_methodology.js'
import * as AnalyticsGetBusinessMetrics from './tools/analytics_get_business_metrics.js'
import * as AnalyticsGetCandidateCoverage from './tools/analytics_get_candidate_coverage.js'
import * as AnalyticsGetChannelBreakdown from './tools/analytics_get_channel_breakdown.js'
import * as AnalyticsGetConsentCoverage from './tools/analytics_get_consent_coverage.js'
import * as AnalyticsGetContent from './tools/analytics_get_content.js'
import * as AnalyticsGetConversions from './tools/analytics_get_conversions.js'
import * as AnalyticsGetCoverage from './tools/analytics_get_coverage.js'
import * as AnalyticsGetDimensions from './tools/analytics_get_dimensions.js'
import * as AnalyticsGetEntitlement from './tools/analytics_get_entitlement.js'
import * as AnalyticsGetEvents from './tools/analytics_get_events.js'
import * as AnalyticsGetExperiment from './tools/analytics_get_experiment.js'
import * as AnalyticsGetForecast from './tools/analytics_get_forecast.js'
import * as AnalyticsGetFunnel from './tools/analytics_get_funnel.js'
import * as AnalyticsGetHealth from './tools/analytics_get_health.js'
import * as AnalyticsGetImpactReport from './tools/analytics_get_impact_report.js'
import * as AnalyticsGetOnboardingState from './tools/analytics_get_onboarding_state.js'
import * as AnalyticsGetOverview from './tools/analytics_get_overview.js'
import * as AnalyticsGetPaths from './tools/analytics_get_paths.js'
import * as AnalyticsGetPersonJourney from './tools/analytics_get_person_journey.js'
import * as AnalyticsGetPostPurchaseSurveyReport from './tools/analytics_get_post_purchase_survey_report.js'
import * as AnalyticsGetPredictionEligibility from './tools/analytics_get_prediction_eligibility.js'
import * as AnalyticsGetSessionTimeline from './tools/analytics_get_session_timeline.js'
import * as AnalyticsGetTimeseries from './tools/analytics_get_timeseries.js'
import * as AnalyticsGetViewEvidenceStatus from './tools/analytics_get_view_evidence_status.js'
import * as AnalyticsGetVisitorJourney from './tools/analytics_get_visitor_journey.js'
import * as AnalyticsListActivationDestinations from './tools/analytics_list_activation_destinations.js'
import * as AnalyticsListActivationReceipts from './tools/analytics_list_activation_receipts.js'
import * as AnalyticsListCampaignLinks from './tools/analytics_list_campaign_links.js'
import * as AnalyticsListConnections from './tools/analytics_list_connections.js'
import * as AnalyticsListConversionRules from './tools/analytics_list_conversion_rules.js'
import * as AnalyticsListCrmImports from './tools/analytics_list_crm_imports.js'
import * as AnalyticsListEventDefinitions from './tools/analytics_list_event_definitions.js'
import * as AnalyticsListForms from './tools/analytics_list_forms.js'
import * as AnalyticsListFunnels from './tools/analytics_list_funnels.js'
import * as AnalyticsListInferenceReview from './tools/analytics_list_inference_review.js'
import * as AnalyticsListJourneys from './tools/analytics_list_journeys.js'
import * as AnalyticsListLeadScores from './tools/analytics_list_lead_scores.js'
import * as AnalyticsListNamespaceSources from './tools/analytics_list_namespace_sources.js'
import * as AnalyticsListPixels from './tools/analytics_list_pixels.js'
import * as AnalyticsListPredictionTargets from './tools/analytics_list_prediction_targets.js'
import * as AnalyticsListSavedViews from './tools/analytics_list_saved_views.js'
import * as AnalyticsListSessions from './tools/analytics_list_sessions.js'
import * as AnalyticsListSites from './tools/analytics_list_sites.js'
import * as AnalyticsListVisitors from './tools/analytics_list_visitors.js'
import * as AnalyticsPrepareSiteSetup from './tools/analytics_prepare_site_setup.js'
import * as AnalyticsPreviewCrmImport from './tools/analytics_preview_crm_import.js'
import * as AnalyticsRecordExternalEvent from './tools/analytics_record_external_event.js'
import * as AnalyticsRetryActivationDelivery from './tools/analytics_retry_activation_delivery.js'
import * as AnalyticsSaveActivationMapping from './tools/analytics_save_activation_mapping.js'
import * as AnalyticsSetActivationAutomation from './tools/analytics_set_activation_automation.js'
import * as AnalyticsSetExperimentState from './tools/analytics_set_experiment_state.js'
import * as AnalyticsSetPostPurchaseSurveyState from './tools/analytics_set_post_purchase_survey_state.js'
import * as AnalyticsSetupSite from './tools/analytics_setup_site.js'
import * as AnalyticsTestActivationDestination from './tools/analytics_test_activation_destination.js'
import * as AnalyticsTestEventDefinition from './tools/analytics_test_event_definition.js'
import * as AnalyticsTestFunnel from './tools/analytics_test_funnel.js'
import * as AnalyticsUpdateEventDefinition from './tools/analytics_update_event_definition.js'
import * as AnalyticsUpdateOnboardingPreferences from './tools/analytics_update_onboarding_preferences.js'
import * as AnalyticsValidateActivationMapping from './tools/analytics_validate_activation_mapping.js'
import * as AnalyticsVerifyLiveEventDefinition from './tools/analytics_verify_live_event_definition.js'
import * as AnalyticsVerifySiteSetup from './tools/analytics_verify_site_setup.js'
import * as AnalyticsWithdrawConsent from './tools/analytics_withdraw_consent.js'
import * as WebAnalyzeSiteSimilarity from './tools/analyze_site_similarity.js'
import * as WebArchiveRead from './tools/archive_read.js'
import * as WebAuditSite from './tools/audit_site.js'
import * as WebCheckSiteExport from './tools/check_site_export.js'
import * as WebDiffPage from './tools/diff_page.js'
import * as WebExtractSite from './tools/extract_site.js'
import * as WebExtractUrl from './tools/extract_url.js'
import * as WebMapSiteUrls from './tools/map_site_urls.js'
import * as WebMapWaybackSnapshots from './tools/map_wayback_snapshots.js'
import * as WebSiteExportImage from './tools/site_export_image.js'
import * as WebSiteExportRead from './tools/site_export_read.js'
import * as ArtifactsArchiveArtifactTemplate from './tools/archive_artifact_template.js'
import * as ArtifactsDescribe from './tools/artifact_describe.js'
import * as ArtifactsDownload from './tools/artifact_download.js'
import * as ArtifactsReadRetained from './tools/artifact_read.js'
import * as ArtifactsCreateArtifactTemplate from './tools/create_artifact_template.js'
import * as ArtifactsGetArtifactTemplate from './tools/get_artifact_template.js'
import * as ArtifactsGetArtifactTemplateExample from './tools/get_artifact_template_example.js'
import * as ArtifactsListArtifactTemplates from './tools/list_artifact_templates.js'
import * as ArtifactsRead from './tools/report_artifact_read.js'
import * as ArtifactsUpdateArtifactTemplate from './tools/update_artifact_template.js'
import * as BrowserClick from './tools/browser_click.js'
import * as BrowserClose from './tools/browser_close.js'
import * as BrowserExtensionDelete from './tools/browser_extension_delete.js'
import * as BrowserExtensionImport from './tools/browser_extension_import.js'
import * as BrowserExtensionList from './tools/browser_extension_list.js'
import * as BrowserGoto from './tools/browser_goto.js'
import * as BrowserListReplays from './tools/browser_list_replays.js'
import * as BrowserListSessions from './tools/browser_list_sessions.js'
import * as BrowserLocate from './tools/browser_locate.js'
import * as BrowserOpen from './tools/browser_open.js'
import * as BrowserPress from './tools/browser_press.js'
import * as BrowserProfileConnect from './tools/browser_profile_connect.js'
import * as BrowserProfileList from './tools/browser_profile_list.js'
import * as BrowserRead from './tools/browser_read.js'
import * as BrowserReplayAnnotate from './tools/browser_replay_annotate.js'
import * as BrowserReplayDownload from './tools/browser_replay_download.js'
import * as BrowserReplayMark from './tools/browser_replay_mark.js'
import * as BrowserReplayStart from './tools/browser_replay_start.js'
import * as BrowserReplayStop from './tools/browser_replay_stop.js'
import * as BrowserScreenshot from './tools/browser_screenshot.js'
import * as BrowserScroll from './tools/browser_scroll.js'
import * as BrowserType from './tools/browser_type.js'
import * as SupportBugReporting from './tools/bug_reporting.js'
import * as MemoryBulkDeleteNotes from './tools/bulk-delete-notes.js'
import * as MemoryDeleteNote from './tools/delete-note.js'
import * as MemoryExport from './tools/memory-export.js'
import * as MemoryGet from './tools/memory-get.js'
import * as MemoryList from './tools/memory-list.js'
import * as MemoryOutline from './tools/memory-outline.js'
import * as MemoryPut from './tools/memory-put.js'
import * as MemorySearch from './tools/memory-search.js'
import * as MemorySuggest from './tools/memory-suggest.js'
import * as MemoryUpload from './tools/memory-upload.js'
import * as ConnectionsCallServiceConnectionAction from './tools/call_service_connection_action.js'
import * as ConnectionsDescribeServiceConnectionTool from './tools/describe_service_connection_tool.js'
import * as ConnectionsExportConnectedServiceData from './tools/export_connected_service_data.js'
import * as ConnectionsExportSearchConsoleTableData from './tools/export_search_console_table_data.js'
import * as ConnectionsGmailBulkDeleteMessages from './tools/gmail_bulk_delete_messages.js'
import * as ConnectionsGmailBulkManageMessages from './tools/gmail_bulk_manage_messages.js'
import * as ConnectionsGmailCreateReplyDraft from './tools/gmail_create_reply_draft.js'
import * as ConnectionsGmailExportSelection from './tools/gmail_export_selection.js'
import * as ConnectionsGmailGetAttachment from './tools/gmail_get_attachment.js'
import * as ConnectionsGmailGetMessage from './tools/gmail_get_message.js'
import * as ConnectionsGmailGetThread from './tools/gmail_get_thread.js'
import * as ConnectionsGmailImportStatus from './tools/gmail_import_status.js'
import * as ConnectionsGmailImportToMemory from './tools/gmail_import_to_memory.js'
import * as ConnectionsGmailPrepareMemoryImport from './tools/gmail_prepare_memory_import.js'
import * as ConnectionsGmailPrepareSelection from './tools/gmail_prepare_selection.js'
import * as ConnectionsGmailSearchContacts from './tools/gmail_search_contacts.js'
import * as ConnectionsGmailSearchMessages from './tools/gmail_search_messages.js'
import * as ConnectionsGmailSendMessage from './tools/gmail_send_message.js'
import * as ConnectionsGoogleCalendarCreateEvent from './tools/google_calendar_create_event.js'
import * as ConnectionsImportServiceConnectionToMemory from './tools/import_service_connection_to_memory.js'
import * as ConnectionsListServiceConnections from './tools/list_service_connections.js'
import * as ConnectionsMetaAdCreativeMedia from './tools/meta_ad_creative_media.js'
import * as ConnectionsReadServiceConnection from './tools/read_service_connection.js'
import * as ConnectionsRenewConnectedDataDownload from './tools/renew_connected_data_download.js'
import * as ConnectionsSlackSendMessage from './tools/slack_send_message.js'
import * as ConnectionsTestServiceConnection from './tools/test_service_connection.js'
import * as ConnectionsZoomCreateMeeting from './tools/zoom_create_meeting.js'
import * as SerpIntelligencePageSnapshots from './tools/capture_serp_page_snapshots.js'
import * as SerpIntelligenceSnapshot from './tools/capture_serp_snapshot.js'
import * as CommonsClaimPublication from './tools/commons_claim_publication.js'
import * as CommonsDeleteEditorialArticle from './tools/commons_delete_editorial_article.js'
import * as CommonsDeletePublication from './tools/commons_delete_publication.js'
import * as CommonsGetEntity from './tools/commons_get_entity.js'
import * as CommonsGetEntityLedger from './tools/commons_get_entity_ledger.js'
import * as CommonsGetEntityLinkset from './tools/commons_get_entity_linkset.js'
import * as CommonsGetProposal from './tools/commons_get_proposal.js'
import * as CommonsGetPublication from './tools/commons_get_publication.js'
import * as CommonsHostImage from './tools/commons_host_image.js'
import * as CommonsListFilters from './tools/commons_list_filters.js'
import * as CommonsListNeedsLinks from './tools/commons_list_needs_links.js'
import * as CommonsListPublications from './tools/commons_list_publications.js'
import * as CommonsPrepareEntity from './tools/commons_prepare_entity.js'
import * as CommonsPreparePublication from './tools/commons_prepare_publication.js'
import * as CommonsPublishEditorial from './tools/commons_publish_editorial.js'
import * as CommonsSaveFilter from './tools/commons_save_filter.js'
import * as CommonsSearchEntities from './tools/commons_search_entities.js'
import * as CommonsSubmitEntity from './tools/commons_submit_entity.js'
import * as CommonsUpdateEditorialArticle from './tools/commons_update_editorial_article.js'
import * as CommonsValidateEntity from './tools/commons_validate_entity.js'
import * as CommonsValidatePublication from './tools/commons_validate_publication.js'
import * as StorageCostUsage from './tools/cost-usage.js'
import * as StorageUsage from './tools/storage-usage.js'
import * as EditorialCreateReadingRoom from './tools/create_editorial_reading_room.js'
import * as EditorialReadingRoomGuide from './tools/editorial_reading_room_guide.js'
import * as EditorialRenewReadingRoomDownload from './tools/renew_editorial_reading_room_download.js'
import * as ChannelsCreateChannel from './tools/create-channel.js'
import * as ChannelsGetMessageNote from './tools/get-message-note.js'
import * as ChannelsListChannelMembers from './tools/list-channel-members.js'
import * as ChannelsListChannelMessages from './tools/list-channel-messages.js'
import * as ChannelsMyMentions from './tools/my-mentions.js'
import * as ChannelsPollChannel from './tools/poll-channel.js'
import * as ChannelsPostMessage from './tools/post-message.js'
import * as ChannelsReactMessage from './tools/react-message.js'
import * as ChannelsRemoveChannelMember from './tools/remove-channel-member.js'
import * as ChannelsReplyMessage from './tools/reply-message.js'
import * as WebhooksCreateWebhook from './tools/create-webhook.js'
import * as WebhooksListWebhooks from './tools/list-webhooks.js'
import * as WebhooksRevokeWebhook from './tools/revoke-webhook.js'
import * as BillingCreditsInfo from './tools/credits_info.js'
import * as CrmActivityAppend from './tools/crm-activity-append.js'
import * as CrmCounterpartApply from './tools/crm-counterpart-apply.js'
import * as CrmCounterpartPreview from './tools/crm-counterpart-preview.js'
import * as CrmDealTransition from './tools/crm-deal-transition.js'
import * as CrmDealUpsert from './tools/crm-deal-upsert.js'
import * as CrmDuplicateSearch from './tools/crm-duplicate-search.js'
import * as CrmFormCreate from './tools/crm-form-create.js'
import * as CrmFormPreview from './tools/crm-form-preview.js'
import * as CrmFormRevoke from './tools/crm-form-revoke.js'
import * as CrmFormStatus from './tools/crm-form-status.js'
import * as CrmImportApply from './tools/crm-import-apply.js'
import * as CrmImportPreview from './tools/crm-import-preview.js'
import * as CrmMergeApply from './tools/crm-merge-apply.js'
import * as CrmMergePreview from './tools/crm-merge-preview.js'
import * as CrmOrganizationGet from './tools/crm-organization-get.js'
import * as CrmOrganizationSearch from './tools/crm-organization-search.js'
import * as CrmOrganizationUpsert from './tools/crm-organization-upsert.js'
import * as CrmPersonGet from './tools/crm-person-get.js'
import * as CrmPersonSearch from './tools/crm-person-search.js'
import * as CrmPersonUpsert from './tools/crm-person-upsert.js'
import * as CrmPipelineList from './tools/crm-pipeline-list.js'
import * as CrmPipelineUpsert from './tools/crm-pipeline-upsert.js'
import * as CrmQualityList from './tools/crm-quality-list.js'
import * as CrmTaskUpsert from './tools/crm-task-upsert.js'
import * as CrmWorkSearch from './tools/crm-work-search.js'
import * as DirectoryRun from './tools/directory_workflow.js'
import * as DirectoryWorkflowStatus from './tools/directory_workflow_status.js'
import * as DirectoryGetLocalSourcebookContract from './tools/get-local-sourcebook-contract.js'
import * as DirectoryListLocalSourcebookTags from './tools/list-local-sourcebook-tags.js'
import * as DirectoryLocalSourcebookRefresh from './tools/local_sourcebook_refresh.js'
import * as DirectoryLocalSourcebookSubmissionStatus from './tools/local_sourcebook_submission_status.js'
import * as DirectoryLocalSourcebookCapture from './tools/local-sourcebook-capture.js'
import * as DirectoryLocationMarkets from './tools/location_markets.js'
import * as DirectoryPrepareLocalSourcebookWrite from './tools/prepare-local-sourcebook-write.js'
import * as DirectoryResolveLocalSourcebookTags from './tools/resolve-local-sourcebook-tags.js'
import * as DirectoryValidateLocalSourcebookWrite from './tools/validate-local-sourcebook-write.js'
import * as FacebookAdSearch from './tools/facebook_ad_search.js'
import * as FacebookAdTranscribe from './tools/facebook_ad_transcribe.js'
import * as FacebookPageIntel from './tools/facebook_page_intel.js'
import * as FacebookReelsInventory from './tools/facebook_reels_inventory.js'
import * as FacebookVideoTranscribe from './tools/facebook_video_transcribe.js'
import * as FactsHistory from './tools/fact-history.js'
import * as FactsRecordFact from './tools/record-fact.js'
import * as ReviewsG2Reviews from './tools/g2_reviews.js'
import * as ReviewsTrustpilotReviews from './tools/trustpilot_reviews.js'
import * as GoogleAdsPageIntel from './tools/google_ads_page_intel.js'
import * as GoogleAdsSearch from './tools/google_ads_search.js'
import * as GoogleAdsTranscribe from './tools/google_ads_transcribe.js'
import * as SearchHarvestPaa from './tools/harvest_paa.js'
import * as SearchNewsSearch from './tools/news_search.js'
import * as SearchSearchSerp from './tools/search_serp.js'
import * as SearchSerpIdentityCreate from './tools/serp_identity_create.js'
import * as SearchSerpIdentityDelete from './tools/serp_identity_delete.js'
import * as SearchSerpIdentityList from './tools/serp_identity_list.js'
import * as ImagesAssetDelete from './tools/image_asset_delete.js'
import * as ImagesAssetGet from './tools/image_asset_get.js'
import * as ImagesAssetList from './tools/image_asset_list.js'
import * as ImagesAssetMove from './tools/image_asset_move.js'
import * as ImagesAssetSave from './tools/image_asset_save.js'
import * as ImagesAssetSearch from './tools/image_asset_search.js'
import * as ImagesFolderCreate from './tools/image_folder_create.js'
import * as ImagesFolderList from './tools/image_folder_list.js'
import * as ImagesProjectCreate from './tools/image_project_create.js'
import * as ImagesProjectList from './tools/image_project_list.js'
import * as InstagramAccountAbout from './tools/instagram_account_about.js'
import * as InstagramAudioReels from './tools/instagram_audio_reels.js'
import * as InstagramBasicProfile from './tools/instagram_basic_profile.js'
import * as InstagramCommentLikers from './tools/instagram_comment_likers.js'
import * as InstagramCommentReplies from './tools/instagram_comment_replies.js'
import * as InstagramEmbed from './tools/instagram_embed.js'
import * as InstagramFollowers from './tools/instagram_followers.js'
import * as InstagramFollowing from './tools/instagram_following.js'
import * as InstagramHashtagAnalytics from './tools/instagram_hashtag_analytics.js'
import * as InstagramHashtagRecentPosts from './tools/instagram_hashtag_recent_posts.js'
import * as InstagramHashtagTopPosts from './tools/instagram_hashtag_top_posts.js'
import * as InstagramHighlightDetail from './tools/instagram_highlight_detail.js'
import * as InstagramLocationDetails from './tools/instagram_location_details.js'
import * as InstagramLocationPosts from './tools/instagram_location_posts.js'
import * as InstagramMediaDownload from './tools/instagram_media_download.js'
import * as InstagramMediaTranscript from './tools/instagram_media_transcript.js'
import * as InstagramPost from './tools/instagram_post.js'
import * as InstagramPostComments from './tools/instagram_post_comments.js'
import * as InstagramPostLikers from './tools/instagram_post_likers.js'
import * as InstagramProfileContact from './tools/instagram_profile_contact.js'
import * as InstagramProfileContent from './tools/instagram_profile_content.js'
import * as InstagramProfileDetails from './tools/instagram_profile_details.js'
import * as InstagramReelTranscript from './tools/instagram_reel_transcript.js'
import * as InstagramReelsSearch from './tools/instagram_reels_search.js'
import * as InstagramSearch from './tools/instagram_search.js'
import * as InstagramSearchAudio from './tools/instagram_search_audio.js'
import * as InstagramSearchFollowers from './tools/instagram_search_followers.js'
import * as InstagramSearchFollowing from './tools/instagram_search_following.js'
import * as InstagramSearchHashtag from './tools/instagram_search_hashtag.js'
import * as InstagramSearchLocations from './tools/instagram_search_locations.js'
import * as InstagramSearchProfiles from './tools/instagram_search_profiles.js'
import * as InstagramSearchProfilesContact from './tools/instagram_search_profiles_contact.js'
import * as InstagramSimilarProfiles from './tools/instagram_similar_profiles.js'
import * as InstagramStoriesFull from './tools/instagram_stories_full.js'
import * as InstagramStoriesThin from './tools/instagram_stories_thin.js'
import * as InstagramStory from './tools/instagram_story.js'
import * as InstagramSuggestedProfiles from './tools/instagram_suggested_profiles.js'
import * as InstagramTaggedPosts from './tools/instagram_tagged_posts.js'
import * as InstagramTrendingReels from './tools/instagram_trending_reels.js'
import * as InstagramUserHighlights from './tools/instagram_user_highlights.js'
import * as InstagramUserPosts from './tools/instagram_user_posts.js'
import * as InstagramUserReels from './tools/instagram_user_reels.js'
import * as InstagramUserReelsLoggedIn from './tools/instagram_user_reels_logged_in.js'
import * as InstagramUserReposts from './tools/instagram_user_reposts.js'
import * as InstagramWebReelsSearch from './tools/instagram_web_reels_search.js'
import * as LeadsEnrich from './tools/lead_list_enrich.js'
import * as LeadsEnrichStatus from './tools/lead_list_enrich_status.js'
import * as LeadsImport from './tools/lead_list_import.js'
import * as LeadsUploadStart from './tools/lead_list_upload_start.js'
import * as LeadListsLeadListEnrichCancel from './tools/lead_list_enrich_cancel.js'
import * as LibraryIngest from './tools/library-ingest.js'
import * as LinkedinAd from './tools/linkedin_ad.js'
import * as LinkedinAds from './tools/linkedin_ads.js'
import * as LinkedinAdsSearch from './tools/linkedin_ads_search.js'
import * as LinkedinArticle from './tools/linkedin_article.js'
import * as LinkedinCommentReactions from './tools/linkedin_comment_reactions.js'
import * as LinkedinCommentReplies from './tools/linkedin_comment_replies.js'
import * as LinkedinCompany from './tools/linkedin_company.js'
import * as LinkedinCompanyEmployees from './tools/linkedin_company_employees.js'
import * as LinkedinCompanyPosts from './tools/linkedin_company_posts.js'
import * as LinkedinCompanyPostsThin from './tools/linkedin_company_posts_thin.js'
import * as LinkedinCompanyThin from './tools/linkedin_company_thin.js'
import * as LinkedinEmail from './tools/linkedin_email.js'
import * as LinkedinGroup from './tools/linkedin_group.js'
import * as LinkedinGroupPosts from './tools/linkedin_group_posts.js'
import * as LinkedinJob from './tools/linkedin_job.js'
import * as LinkedinJobs from './tools/linkedin_jobs.js'
import * as LinkedinJobsThin from './tools/linkedin_jobs_thin.js'
import * as LinkedinPost from './tools/linkedin_post.js'
import * as LinkedinPostComments from './tools/linkedin_post_comments.js'
import * as LinkedinPostReactions from './tools/linkedin_post_reactions.js'
import * as LinkedinPostTranscript from './tools/linkedin_post_transcript.js'
import * as LinkedinProfile from './tools/linkedin_profile.js'
import * as LinkedinProfileComments from './tools/linkedin_profile_comments.js'
import * as LinkedinProfilePostsFull from './tools/linkedin_profile_posts_full.js'
import * as LinkedinProfilePostsThin from './tools/linkedin_profile_posts_thin.js'
import * as LinkedinProfileReactions from './tools/linkedin_profile_reactions.js'
import * as LinkedinProfileThin from './tools/linkedin_profile_thin.js'
import * as LinkedinSearchCompanies from './tools/linkedin_search_companies.js'
import * as LinkedinSearchGroups from './tools/linkedin_search_groups.js'
import * as LinkedinSearchLeads from './tools/linkedin_search_leads.js'
import * as LinkedinSearchPosts from './tools/linkedin_search_posts.js'
import * as LinkedinSearchPostsFull from './tools/linkedin_search_posts_full.js'
import * as LinkedinSearchProfiles from './tools/linkedin_search_profiles.js'
import * as LinkedinSearchProfilesEmail from './tools/linkedin_search_profiles_email.js'
import * as LinkedinSearchProfilesThin from './tools/linkedin_search_profiles_thin.js'
import * as LinkedinSearchServices from './tools/linkedin_search_services.js'
import * as TagsListMemoryTags from './tools/list-memory-tags.js'
import * as TagsMergeMemoryTags from './tools/merge-memory-tags.js'
import * as TagsResolveMemoryTags from './tools/resolve-memory-tags.js'
import * as TagsUpsertMemoryTag from './tools/upsert-memory-tag.js'
import * as MapsPlaceIntel from './tools/maps_place_intel.js'
import * as MapsPlaceResume from './tools/maps_place_resume.js'
import * as MapsPlaceStatus from './tools/maps_place_status.js'
import * as MapsSearch from './tools/maps_search.js'
import * as GraphMemoryBacklinks from './tools/memory-backlinks.js'
import * as GraphMemoryGraphPath from './tools/memory-graph-path.js'
import * as GraphMemoryGraphUniverse from './tools/memory-graph-universe.js'
import * as CaptureMemoryCapture from './tools/memory-capture.js'
import * as CaptureMemoryQuestions from './tools/memory-questions.js'
import * as CapturePrepareMemoryWrite from './tools/prepare-memory-write.js'
import * as CaptureValidateMemoryWrite from './tools/validate-memory-write.js'
import * as WorkflowsQueryFanout from './tools/query_fanout_workflow.js'
import * as WorkflowsRankTracker from './tools/rank_tracker_workflow.js'
import * as WorkflowsArtifactRead from './tools/workflow_artifact_read.js'
import * as WorkflowsList from './tools/workflow_list.js'
import * as WorkflowsRun from './tools/workflow_run.js'
import * as WorkflowsStatus from './tools/workflow_status.js'
import * as WorkflowsStep from './tools/workflow_step.js'
import * as WorkflowsSuggest from './tools/workflow_suggest.js'
import * as RedditThread from './tools/reddit_thread.js'
import * as RedditTrending from './tools/reddit_trending.js'
import * as ResearchOrganizationCapture from './tools/research-organization-capture.js'
import * as ResearchOrganizationGet from './tools/research-organization-get.js'
import * as ResearchOrganizationSearch from './tools/research-organization-search.js'
import * as ResearchPersonCapture from './tools/research-person-capture.js'
import * as ResearchPersonGet from './tools/research-person-get.js'
import * as ResearchPersonSearch from './tools/research-person-search.js'
import * as TablesCreate from './tools/table-create.js'
import * as TablesDeleteRows from './tools/table-delete-rows.js'
import * as TablesDescribe from './tools/table-describe.js'
import * as TablesDrop from './tools/table-drop.js'
import * as TablesInsertRows from './tools/table-insert-rows.js'
import * as TablesList from './tools/table-list.js'
import * as TablesQuery from './tools/table-query.js'
import * as RecallTemporalRecall from './tools/temporal-recall.js'
import * as TwitterArticle from './tools/twitter_article.js'
import * as TwitterCommunity from './tools/twitter_community.js'
import * as TwitterCommunityTweets from './tools/twitter_community_tweets.js'
import * as TwitterFollowers from './tools/twitter_followers.js'
import * as TwitterFollowing from './tools/twitter_following.js'
import * as TwitterProfile from './tools/twitter_profile.js'
import * as TwitterReplies from './tools/twitter_replies.js'
import * as TwitterSearch from './tools/twitter_search.js'
import * as TwitterSearchCommunities from './tools/twitter_search_communities.js'
import * as TwitterSearchUsers from './tools/twitter_search_users.js'
import * as TwitterThread from './tools/twitter_thread.js'
import * as TwitterTrends from './tools/twitter_trends.js'
import * as TwitterTweet from './tools/twitter_tweet.js'
import * as TwitterTweetTranscript from './tools/twitter_tweet_transcript.js'
import * as TwitterUserPosts from './tools/twitter_user_posts.js'
import * as TwitterUserTweets from './tools/twitter_user_tweets.js'
import * as VideoFrameAnalysis from './tools/video_frame_analysis.js'
import * as VideoFrameAnalysisStatus from './tools/video_frame_analysis_status.js'
import * as VideoAnalyzeStart from './tools/video-analyze-start.js'
import * as VideoAnalyzeStatus from './tools/video-analyze-status.js'
import * as YoutubeHarvest from './tools/youtube_harvest.js'
import * as YoutubeTranscribe from './tools/youtube_transcribe.js'
import * as ZillowAgent from './tools/zillow_agent.js'
import * as ZillowProperty from './tools/zillow_property.js'
import * as ZillowSearch from './tools/zillow_search.js'

export const MCP_TOOL_BINDINGS = [
  {
    "name": "access-accept-share",
    "category": "access",
    "methodName": "acceptShare"
  },
  {
    "name": "access-approve-sender",
    "category": "access",
    "methodName": "approveSender"
  },
  {
    "name": "access-decline-share",
    "category": "access",
    "methodName": "declineShare"
  },
  {
    "name": "access-inbox-settings",
    "category": "access",
    "methodName": "inboxSettings"
  },
  {
    "name": "access-invite-account",
    "category": "access",
    "methodName": "inviteAccount"
  },
  {
    "name": "access-list-approved-senders",
    "category": "access",
    "methodName": "listApprovedSenders"
  },
  {
    "name": "access-list-keys",
    "category": "access",
    "methodName": "listKeys"
  },
  {
    "name": "access-note-inbox",
    "category": "access",
    "methodName": "noteInbox"
  },
  {
    "name": "access-remove-approved-sender",
    "category": "access",
    "methodName": "removeApprovedSender"
  },
  {
    "name": "access-revoke-key",
    "category": "access",
    "methodName": "revokeKey"
  },
  {
    "name": "access-revoke-share",
    "category": "access",
    "methodName": "revokeShare"
  },
  {
    "name": "access-share-note",
    "category": "access",
    "methodName": "shareNote"
  },
  {
    "name": "access-share-vault",
    "category": "access",
    "methodName": "shareVault"
  },
  {
    "name": "access-swap-vault",
    "category": "access",
    "methodName": "swapVault"
  },
  {
    "name": "access-switch-account",
    "category": "access",
    "methodName": "switchAccount"
  },
  {
    "name": "access-unlink-share",
    "category": "access",
    "methodName": "unlinkShare"
  },
  {
    "name": "add-vault",
    "category": "vaults",
    "methodName": "addVault"
  },
  {
    "name": "ai_visibility_report_guide",
    "category": "other",
    "methodName": "aiVisibilityReportGuide"
  },
  {
    "name": "amazon_bestsellers",
    "category": "amazon",
    "methodName": "bestsellers"
  },
  {
    "name": "amazon_deals",
    "category": "amazon",
    "methodName": "deals"
  },
  {
    "name": "amazon_offers",
    "category": "amazon",
    "methodName": "offers"
  },
  {
    "name": "amazon_product",
    "category": "amazon",
    "methodName": "product"
  },
  {
    "name": "amazon_products_by_asin",
    "category": "amazon",
    "methodName": "productsByAsin"
  },
  {
    "name": "amazon_reviews",
    "category": "amazon",
    "methodName": "reviews"
  },
  {
    "name": "amazon_search",
    "category": "amazon",
    "methodName": "search"
  },
  {
    "name": "amazon_seller",
    "category": "amazon",
    "methodName": "seller"
  },
  {
    "name": "amazon_seller_products",
    "category": "amazon",
    "methodName": "sellerProducts"
  },
  {
    "name": "analytics_apply_site_setup",
    "category": "analytics",
    "methodName": "applySiteSetup"
  },
  {
    "name": "analytics_archive_event_definition",
    "category": "analytics",
    "methodName": "archiveEventDefinition"
  },
  {
    "name": "analytics_commit_crm_import",
    "category": "analytics",
    "methodName": "commitCrmImport"
  },
  {
    "name": "analytics_create_activation_destination",
    "category": "analytics",
    "methodName": "createActivationDestination"
  },
  {
    "name": "analytics_create_campaign_link",
    "category": "analytics",
    "methodName": "createCampaignLink"
  },
  {
    "name": "analytics_create_conversion_rule",
    "category": "analytics",
    "methodName": "createConversionRule"
  },
  {
    "name": "analytics_create_event_definition",
    "category": "analytics",
    "methodName": "createEventDefinition"
  },
  {
    "name": "analytics_create_experiment",
    "category": "analytics",
    "methodName": "createExperiment"
  },
  {
    "name": "analytics_create_export",
    "category": "analytics",
    "methodName": "createExport"
  },
  {
    "name": "analytics_create_form",
    "category": "analytics",
    "methodName": "createForm"
  },
  {
    "name": "analytics_create_funnel",
    "category": "analytics",
    "methodName": "createFunnel"
  },
  {
    "name": "analytics_create_lead_score",
    "category": "analytics",
    "methodName": "createLeadScore"
  },
  {
    "name": "analytics_create_post_purchase_survey",
    "category": "analytics",
    "methodName": "createPostPurchaseSurvey"
  },
  {
    "name": "analytics_create_prediction_target",
    "category": "analytics",
    "methodName": "createPredictionTarget"
  },
  {
    "name": "analytics_create_saved_view",
    "category": "analytics",
    "methodName": "createSavedView"
  },
  {
    "name": "analytics_delete_privacy_subject",
    "category": "analytics",
    "methodName": "deletePrivacySubject"
  },
  {
    "name": "analytics_delete_saved_view",
    "category": "analytics",
    "methodName": "deleteSavedView"
  },
  {
    "name": "analytics_discover_activation_assets",
    "category": "analytics",
    "methodName": "discoverActivationAssets"
  },
  {
    "name": "analytics_export_crm_csv",
    "category": "analytics",
    "methodName": "exportCrmCsv"
  },
  {
    "name": "analytics_export_google_ads_csv",
    "category": "analytics",
    "methodName": "exportGoogleAdsCsv"
  },
  {
    "name": "analytics_export_meta_technical",
    "category": "analytics",
    "methodName": "exportMetaTechnical"
  },
  {
    "name": "analytics_export_privacy_subject",
    "category": "analytics",
    "methodName": "exportPrivacySubject"
  },
  {
    "name": "analytics_get_acquisition",
    "category": "analytics",
    "methodName": "getAcquisition"
  },
  {
    "name": "analytics_get_attribution_methodology",
    "category": "analytics",
    "methodName": "getAttributionMethodology"
  },
  {
    "name": "analytics_get_business_metrics",
    "category": "analytics",
    "methodName": "getBusinessMetrics"
  },
  {
    "name": "analytics_get_candidate_coverage",
    "category": "analytics",
    "methodName": "getCandidateCoverage"
  },
  {
    "name": "analytics_get_channel_breakdown",
    "category": "analytics",
    "methodName": "getChannelBreakdown"
  },
  {
    "name": "analytics_get_consent_coverage",
    "category": "analytics",
    "methodName": "getConsentCoverage"
  },
  {
    "name": "analytics_get_content",
    "category": "analytics",
    "methodName": "getContent"
  },
  {
    "name": "analytics_get_conversions",
    "category": "analytics",
    "methodName": "getConversions"
  },
  {
    "name": "analytics_get_coverage",
    "category": "analytics",
    "methodName": "getCoverage"
  },
  {
    "name": "analytics_get_dimensions",
    "category": "analytics",
    "methodName": "getDimensions"
  },
  {
    "name": "analytics_get_entitlement",
    "category": "analytics",
    "methodName": "getEntitlement"
  },
  {
    "name": "analytics_get_events",
    "category": "analytics",
    "methodName": "getEvents"
  },
  {
    "name": "analytics_get_experiment",
    "category": "analytics",
    "methodName": "getExperiment"
  },
  {
    "name": "analytics_get_forecast",
    "category": "analytics",
    "methodName": "getForecast"
  },
  {
    "name": "analytics_get_funnel",
    "category": "analytics",
    "methodName": "getFunnel"
  },
  {
    "name": "analytics_get_health",
    "category": "analytics",
    "methodName": "getHealth"
  },
  {
    "name": "analytics_get_impact_report",
    "category": "analytics",
    "methodName": "getImpactReport"
  },
  {
    "name": "analytics_get_onboarding_state",
    "category": "analytics",
    "methodName": "getOnboardingState"
  },
  {
    "name": "analytics_get_overview",
    "category": "analytics",
    "methodName": "getOverview"
  },
  {
    "name": "analytics_get_paths",
    "category": "analytics",
    "methodName": "getPaths"
  },
  {
    "name": "analytics_get_person_journey",
    "category": "analytics",
    "methodName": "getPersonJourney"
  },
  {
    "name": "analytics_get_post_purchase_survey_report",
    "category": "analytics",
    "methodName": "getPostPurchaseSurveyReport"
  },
  {
    "name": "analytics_get_prediction_eligibility",
    "category": "analytics",
    "methodName": "getPredictionEligibility"
  },
  {
    "name": "analytics_get_session_timeline",
    "category": "analytics",
    "methodName": "getSessionTimeline"
  },
  {
    "name": "analytics_get_timeseries",
    "category": "analytics",
    "methodName": "getTimeseries"
  },
  {
    "name": "analytics_get_view_evidence_status",
    "category": "analytics",
    "methodName": "getViewEvidenceStatus"
  },
  {
    "name": "analytics_get_visitor_journey",
    "category": "analytics",
    "methodName": "getVisitorJourney"
  },
  {
    "name": "analytics_list_activation_destinations",
    "category": "analytics",
    "methodName": "listActivationDestinations"
  },
  {
    "name": "analytics_list_activation_receipts",
    "category": "analytics",
    "methodName": "listActivationReceipts"
  },
  {
    "name": "analytics_list_campaign_links",
    "category": "analytics",
    "methodName": "listCampaignLinks"
  },
  {
    "name": "analytics_list_connections",
    "category": "analytics",
    "methodName": "listConnections"
  },
  {
    "name": "analytics_list_conversion_rules",
    "category": "analytics",
    "methodName": "listConversionRules"
  },
  {
    "name": "analytics_list_crm_imports",
    "category": "analytics",
    "methodName": "listCrmImports"
  },
  {
    "name": "analytics_list_event_definitions",
    "category": "analytics",
    "methodName": "listEventDefinitions"
  },
  {
    "name": "analytics_list_forms",
    "category": "analytics",
    "methodName": "listForms"
  },
  {
    "name": "analytics_list_funnels",
    "category": "analytics",
    "methodName": "listFunnels"
  },
  {
    "name": "analytics_list_inference_review",
    "category": "analytics",
    "methodName": "listInferenceReview"
  },
  {
    "name": "analytics_list_journeys",
    "category": "analytics",
    "methodName": "listJourneys"
  },
  {
    "name": "analytics_list_lead_scores",
    "category": "analytics",
    "methodName": "listLeadScores"
  },
  {
    "name": "analytics_list_namespace_sources",
    "category": "analytics",
    "methodName": "listNamespaceSources"
  },
  {
    "name": "analytics_list_pixels",
    "category": "analytics",
    "methodName": "listPixels"
  },
  {
    "name": "analytics_list_prediction_targets",
    "category": "analytics",
    "methodName": "listPredictionTargets"
  },
  {
    "name": "analytics_list_saved_views",
    "category": "analytics",
    "methodName": "listSavedViews"
  },
  {
    "name": "analytics_list_sessions",
    "category": "analytics",
    "methodName": "listSessions"
  },
  {
    "name": "analytics_list_sites",
    "category": "analytics",
    "methodName": "listSites"
  },
  {
    "name": "analytics_list_visitors",
    "category": "analytics",
    "methodName": "listVisitors"
  },
  {
    "name": "analytics_prepare_site_setup",
    "category": "analytics",
    "methodName": "prepareSiteSetup"
  },
  {
    "name": "analytics_preview_crm_import",
    "category": "analytics",
    "methodName": "previewCrmImport"
  },
  {
    "name": "analytics_record_external_event",
    "category": "analytics",
    "methodName": "recordExternalEvent"
  },
  {
    "name": "analytics_retry_activation_delivery",
    "category": "analytics",
    "methodName": "retryActivationDelivery"
  },
  {
    "name": "analytics_save_activation_mapping",
    "category": "analytics",
    "methodName": "saveActivationMapping"
  },
  {
    "name": "analytics_set_activation_automation",
    "category": "analytics",
    "methodName": "setActivationAutomation"
  },
  {
    "name": "analytics_set_experiment_state",
    "category": "analytics",
    "methodName": "setExperimentState"
  },
  {
    "name": "analytics_set_post_purchase_survey_state",
    "category": "analytics",
    "methodName": "setPostPurchaseSurveyState"
  },
  {
    "name": "analytics_setup_site",
    "category": "analytics",
    "methodName": "setupSite"
  },
  {
    "name": "analytics_test_activation_destination",
    "category": "analytics",
    "methodName": "testActivationDestination"
  },
  {
    "name": "analytics_test_event_definition",
    "category": "analytics",
    "methodName": "testEventDefinition"
  },
  {
    "name": "analytics_test_funnel",
    "category": "analytics",
    "methodName": "testFunnel"
  },
  {
    "name": "analytics_update_event_definition",
    "category": "analytics",
    "methodName": "updateEventDefinition"
  },
  {
    "name": "analytics_update_onboarding_preferences",
    "category": "analytics",
    "methodName": "updateOnboardingPreferences"
  },
  {
    "name": "analytics_validate_activation_mapping",
    "category": "analytics",
    "methodName": "validateActivationMapping"
  },
  {
    "name": "analytics_verify_live_event_definition",
    "category": "analytics",
    "methodName": "verifyLiveEventDefinition"
  },
  {
    "name": "analytics_verify_site_setup",
    "category": "analytics",
    "methodName": "verifySiteSetup"
  },
  {
    "name": "analytics_withdraw_consent",
    "category": "analytics",
    "methodName": "withdrawConsent"
  },
  {
    "name": "analyze_site_similarity",
    "category": "web",
    "methodName": "analyzeSiteSimilarity"
  },
  {
    "name": "archive_artifact_template",
    "category": "artifacts",
    "methodName": "archiveArtifactTemplate"
  },
  {
    "name": "archive_read",
    "category": "web",
    "methodName": "archiveRead"
  },
  {
    "name": "artifact_describe",
    "category": "artifacts",
    "methodName": "describe"
  },
  {
    "name": "artifact_download",
    "category": "artifacts",
    "methodName": "download"
  },
  {
    "name": "artifact_read",
    "category": "artifacts",
    "methodName": "readRetained"
  },
  {
    "name": "audit_site",
    "category": "web",
    "methodName": "auditSite"
  },
  {
    "name": "browser_click",
    "category": "browser",
    "methodName": "click"
  },
  {
    "name": "browser_close",
    "category": "browser",
    "methodName": "close"
  },
  {
    "name": "browser_extension_delete",
    "category": "browser",
    "methodName": "extensionDelete"
  },
  {
    "name": "browser_extension_import",
    "category": "browser",
    "methodName": "extensionImport"
  },
  {
    "name": "browser_extension_list",
    "category": "browser",
    "methodName": "extensionList"
  },
  {
    "name": "browser_goto",
    "category": "browser",
    "methodName": "goto"
  },
  {
    "name": "browser_list_replays",
    "category": "browser",
    "methodName": "listReplays"
  },
  {
    "name": "browser_list_sessions",
    "category": "browser",
    "methodName": "listSessions"
  },
  {
    "name": "browser_locate",
    "category": "browser",
    "methodName": "locate"
  },
  {
    "name": "browser_open",
    "category": "browser",
    "methodName": "open"
  },
  {
    "name": "browser_press",
    "category": "browser",
    "methodName": "press"
  },
  {
    "name": "browser_profile_connect",
    "category": "browser",
    "methodName": "profileConnect"
  },
  {
    "name": "browser_profile_list",
    "category": "browser",
    "methodName": "profileList"
  },
  {
    "name": "browser_read",
    "category": "browser",
    "methodName": "read"
  },
  {
    "name": "browser_replay_annotate",
    "category": "browser",
    "methodName": "replayAnnotate"
  },
  {
    "name": "browser_replay_download",
    "category": "browser",
    "methodName": "replayDownload"
  },
  {
    "name": "browser_replay_mark",
    "category": "browser",
    "methodName": "replayMark"
  },
  {
    "name": "browser_replay_start",
    "category": "browser",
    "methodName": "replayStart"
  },
  {
    "name": "browser_replay_stop",
    "category": "browser",
    "methodName": "replayStop"
  },
  {
    "name": "browser_screenshot",
    "category": "browser",
    "methodName": "screenshot"
  },
  {
    "name": "browser_scroll",
    "category": "browser",
    "methodName": "scroll"
  },
  {
    "name": "browser_type",
    "category": "browser",
    "methodName": "type"
  },
  {
    "name": "bug_reporting",
    "category": "support",
    "methodName": "bugReporting"
  },
  {
    "name": "bulk-delete-notes",
    "category": "memory",
    "methodName": "bulkDeleteNotes"
  },
  {
    "name": "call_service_connection_action",
    "category": "connections",
    "methodName": "callServiceConnectionAction"
  },
  {
    "name": "capture_serp_page_snapshots",
    "category": "serpIntelligence",
    "methodName": "pageSnapshots"
  },
  {
    "name": "capture_serp_snapshot",
    "category": "serpIntelligence",
    "methodName": "snapshot"
  },
  {
    "name": "check_site_export",
    "category": "web",
    "methodName": "checkSiteExport"
  },
  {
    "name": "commons_claim_publication",
    "category": "commons",
    "methodName": "claimPublication"
  },
  {
    "name": "commons_delete_editorial_article",
    "category": "commons",
    "methodName": "deleteEditorialArticle"
  },
  {
    "name": "commons_delete_publication",
    "category": "commons",
    "methodName": "deletePublication"
  },
  {
    "name": "commons_get_entity",
    "category": "commons",
    "methodName": "getEntity"
  },
  {
    "name": "commons_get_entity_ledger",
    "category": "commons",
    "methodName": "getEntityLedger"
  },
  {
    "name": "commons_get_entity_linkset",
    "category": "commons",
    "methodName": "getEntityLinkset"
  },
  {
    "name": "commons_get_proposal",
    "category": "commons",
    "methodName": "getProposal"
  },
  {
    "name": "commons_get_publication",
    "category": "commons",
    "methodName": "getPublication"
  },
  {
    "name": "commons_host_image",
    "category": "commons",
    "methodName": "hostImage"
  },
  {
    "name": "commons_list_filters",
    "category": "commons",
    "methodName": "listFilters"
  },
  {
    "name": "commons_list_needs_links",
    "category": "commons",
    "methodName": "listNeedsLinks"
  },
  {
    "name": "commons_list_publications",
    "category": "commons",
    "methodName": "listPublications"
  },
  {
    "name": "commons_prepare_entity",
    "category": "commons",
    "methodName": "prepareEntity"
  },
  {
    "name": "commons_prepare_publication",
    "category": "commons",
    "methodName": "preparePublication"
  },
  {
    "name": "commons_publish_editorial",
    "category": "commons",
    "methodName": "publishEditorial"
  },
  {
    "name": "commons_save_filter",
    "category": "commons",
    "methodName": "saveFilter"
  },
  {
    "name": "commons_search_entities",
    "category": "commons",
    "methodName": "searchEntities"
  },
  {
    "name": "commons_submit_entity",
    "category": "commons",
    "methodName": "submitEntity"
  },
  {
    "name": "commons_update_editorial_article",
    "category": "commons",
    "methodName": "updateEditorialArticle"
  },
  {
    "name": "commons_validate_entity",
    "category": "commons",
    "methodName": "validateEntity"
  },
  {
    "name": "commons_validate_publication",
    "category": "commons",
    "methodName": "validatePublication"
  },
  {
    "name": "cost-usage",
    "category": "storage",
    "methodName": "costUsage"
  },
  {
    "name": "create_ai_visibility_report",
    "category": "other",
    "methodName": "createAiVisibilityReport"
  },
  {
    "name": "create_artifact_template",
    "category": "artifacts",
    "methodName": "createArtifactTemplate"
  },
  {
    "name": "create_editorial_reading_room",
    "category": "editorial",
    "methodName": "createReadingRoom"
  },
  {
    "name": "create-channel",
    "category": "channels",
    "methodName": "createChannel"
  },
  {
    "name": "create-secure-vault",
    "category": "vaults",
    "methodName": "createSecureVault"
  },
  {
    "name": "create-webhook",
    "category": "webhooks",
    "methodName": "createWebhook"
  },
  {
    "name": "credits_info",
    "category": "billing",
    "methodName": "creditsInfo"
  },
  {
    "name": "crm-activity-append",
    "category": "crm",
    "methodName": "activityAppend"
  },
  {
    "name": "crm-counterpart-apply",
    "category": "crm",
    "methodName": "counterpartApply"
  },
  {
    "name": "crm-counterpart-preview",
    "category": "crm",
    "methodName": "counterpartPreview"
  },
  {
    "name": "crm-deal-transition",
    "category": "crm",
    "methodName": "dealTransition"
  },
  {
    "name": "crm-deal-upsert",
    "category": "crm",
    "methodName": "dealUpsert"
  },
  {
    "name": "crm-duplicate-search",
    "category": "crm",
    "methodName": "duplicateSearch"
  },
  {
    "name": "crm-form-create",
    "category": "crm",
    "methodName": "formCreate"
  },
  {
    "name": "crm-form-preview",
    "category": "crm",
    "methodName": "formPreview"
  },
  {
    "name": "crm-form-revoke",
    "category": "crm",
    "methodName": "formRevoke"
  },
  {
    "name": "crm-form-status",
    "category": "crm",
    "methodName": "formStatus"
  },
  {
    "name": "crm-import-apply",
    "category": "crm",
    "methodName": "importApply"
  },
  {
    "name": "crm-import-preview",
    "category": "crm",
    "methodName": "importPreview"
  },
  {
    "name": "crm-merge-apply",
    "category": "crm",
    "methodName": "mergeApply"
  },
  {
    "name": "crm-merge-preview",
    "category": "crm",
    "methodName": "mergePreview"
  },
  {
    "name": "crm-organization-get",
    "category": "crm",
    "methodName": "organizationGet"
  },
  {
    "name": "crm-organization-search",
    "category": "crm",
    "methodName": "organizationSearch"
  },
  {
    "name": "crm-organization-upsert",
    "category": "crm",
    "methodName": "organizationUpsert"
  },
  {
    "name": "crm-person-get",
    "category": "crm",
    "methodName": "personGet"
  },
  {
    "name": "crm-person-search",
    "category": "crm",
    "methodName": "personSearch"
  },
  {
    "name": "crm-person-upsert",
    "category": "crm",
    "methodName": "personUpsert"
  },
  {
    "name": "crm-pipeline-list",
    "category": "crm",
    "methodName": "pipelineList"
  },
  {
    "name": "crm-pipeline-upsert",
    "category": "crm",
    "methodName": "pipelineUpsert"
  },
  {
    "name": "crm-quality-list",
    "category": "crm",
    "methodName": "qualityList"
  },
  {
    "name": "crm-task-upsert",
    "category": "crm",
    "methodName": "taskUpsert"
  },
  {
    "name": "crm-work-search",
    "category": "crm",
    "methodName": "workSearch"
  },
  {
    "name": "delete-note",
    "category": "memory",
    "methodName": "deleteNote"
  },
  {
    "name": "delete-vault",
    "category": "vaults",
    "methodName": "deleteVault"
  },
  {
    "name": "describe_service_connection_tool",
    "category": "connections",
    "methodName": "describeServiceConnectionTool"
  },
  {
    "name": "diff_page",
    "category": "web",
    "methodName": "diffPage"
  },
  {
    "name": "directory_workflow",
    "category": "directory",
    "methodName": "run"
  },
  {
    "name": "directory_workflow_status",
    "category": "directory",
    "methodName": "workflowStatus"
  },
  {
    "name": "editorial_reading_room_guide",
    "category": "editorial",
    "methodName": "readingRoomGuide"
  },
  {
    "name": "export_connected_service_data",
    "category": "connections",
    "methodName": "exportConnectedServiceData"
  },
  {
    "name": "export_search_console_table_data",
    "category": "connections",
    "methodName": "exportSearchConsoleTableData"
  },
  {
    "name": "extract_site",
    "category": "web",
    "methodName": "extractSite"
  },
  {
    "name": "extract_url",
    "category": "web",
    "methodName": "extractUrl"
  },
  {
    "name": "extract_url_status",
    "category": "other",
    "methodName": "extractUrlStatus"
  },
  {
    "name": "facebook_ad_search",
    "category": "facebook",
    "methodName": "adSearch"
  },
  {
    "name": "facebook_ad_transcribe",
    "category": "facebook",
    "methodName": "adTranscribe"
  },
  {
    "name": "facebook_page_intel",
    "category": "facebook",
    "methodName": "pageIntel"
  },
  {
    "name": "facebook_reels_inventory",
    "category": "facebook",
    "methodName": "reelsInventory"
  },
  {
    "name": "facebook_video_transcribe",
    "category": "facebook",
    "methodName": "videoTranscribe"
  },
  {
    "name": "fact-history",
    "category": "facts",
    "methodName": "history"
  },
  {
    "name": "g2_reviews",
    "category": "reviews",
    "methodName": "g2Reviews"
  },
  {
    "name": "get_artifact_template",
    "category": "artifacts",
    "methodName": "getArtifactTemplate"
  },
  {
    "name": "get_artifact_template_example",
    "category": "artifacts",
    "methodName": "getArtifactTemplateExample"
  },
  {
    "name": "get-chat-link",
    "category": "access",
    "methodName": "getChatLink"
  },
  {
    "name": "get-local-sourcebook-contract",
    "category": "directory",
    "methodName": "getLocalSourcebookContract"
  },
  {
    "name": "get-message-note",
    "category": "channels",
    "methodName": "getMessageNote"
  },
  {
    "name": "get-vault-app-link",
    "category": "access",
    "methodName": "getVaultAppLink"
  },
  {
    "name": "get-vault-contract",
    "category": "vaults",
    "methodName": "getVaultContract"
  },
  {
    "name": "gmail_bulk_delete_messages",
    "category": "connections",
    "methodName": "gmailBulkDeleteMessages"
  },
  {
    "name": "gmail_bulk_manage_messages",
    "category": "connections",
    "methodName": "gmailBulkManageMessages"
  },
  {
    "name": "gmail_create_reply_draft",
    "category": "connections",
    "methodName": "gmailCreateReplyDraft"
  },
  {
    "name": "gmail_export_selection",
    "category": "connections",
    "methodName": "gmailExportSelection"
  },
  {
    "name": "gmail_get_attachment",
    "category": "connections",
    "methodName": "gmailGetAttachment"
  },
  {
    "name": "gmail_get_message",
    "category": "connections",
    "methodName": "gmailGetMessage"
  },
  {
    "name": "gmail_get_thread",
    "category": "connections",
    "methodName": "gmailGetThread"
  },
  {
    "name": "gmail_import_status",
    "category": "connections",
    "methodName": "gmailImportStatus"
  },
  {
    "name": "gmail_import_to_memory",
    "category": "connections",
    "methodName": "gmailImportToMemory"
  },
  {
    "name": "gmail_prepare_memory_import",
    "category": "connections",
    "methodName": "gmailPrepareMemoryImport"
  },
  {
    "name": "gmail_prepare_selection",
    "category": "connections",
    "methodName": "gmailPrepareSelection"
  },
  {
    "name": "gmail_search_contacts",
    "category": "connections",
    "methodName": "gmailSearchContacts"
  },
  {
    "name": "gmail_search_messages",
    "category": "connections",
    "methodName": "gmailSearchMessages"
  },
  {
    "name": "gmail_send_message",
    "category": "connections",
    "methodName": "gmailSendMessage"
  },
  {
    "name": "google_ads_page_intel",
    "category": "googleAds",
    "methodName": "pageIntel"
  },
  {
    "name": "google_ads_search",
    "category": "googleAds",
    "methodName": "search"
  },
  {
    "name": "google_ads_transcribe",
    "category": "googleAds",
    "methodName": "transcribe"
  },
  {
    "name": "google_calendar_create_event",
    "category": "connections",
    "methodName": "googleCalendarCreateEvent"
  },
  {
    "name": "harvest_paa",
    "category": "search",
    "methodName": "harvestPaa"
  },
  {
    "name": "harvest_paa_start",
    "category": "other",
    "methodName": "harvestPaaStart"
  },
  {
    "name": "harvest_paa_status",
    "category": "other",
    "methodName": "harvestPaaStatus"
  },
  {
    "name": "image_asset_delete",
    "category": "images",
    "methodName": "assetDelete"
  },
  {
    "name": "image_asset_get",
    "category": "images",
    "methodName": "assetGet"
  },
  {
    "name": "image_asset_list",
    "category": "images",
    "methodName": "assetList"
  },
  {
    "name": "image_asset_move",
    "category": "images",
    "methodName": "assetMove"
  },
  {
    "name": "image_asset_save",
    "category": "images",
    "methodName": "assetSave"
  },
  {
    "name": "image_asset_search",
    "category": "images",
    "methodName": "assetSearch"
  },
  {
    "name": "image_folder_create",
    "category": "images",
    "methodName": "folderCreate"
  },
  {
    "name": "image_folder_list",
    "category": "images",
    "methodName": "folderList"
  },
  {
    "name": "image_project_create",
    "category": "images",
    "methodName": "projectCreate"
  },
  {
    "name": "image_project_list",
    "category": "images",
    "methodName": "projectList"
  },
  {
    "name": "import_service_connection_to_memory",
    "category": "connections",
    "methodName": "importServiceConnectionToMemory"
  },
  {
    "name": "instagram_account_about",
    "category": "instagram",
    "methodName": "accountAbout"
  },
  {
    "name": "instagram_audio_reels",
    "category": "instagram",
    "methodName": "audioReels"
  },
  {
    "name": "instagram_basic_profile",
    "category": "instagram",
    "methodName": "basicProfile"
  },
  {
    "name": "instagram_comment_likers",
    "category": "instagram",
    "methodName": "commentLikers"
  },
  {
    "name": "instagram_comment_replies",
    "category": "instagram",
    "methodName": "commentReplies"
  },
  {
    "name": "instagram_embed",
    "category": "instagram",
    "methodName": "embed"
  },
  {
    "name": "instagram_followers",
    "category": "instagram",
    "methodName": "followers"
  },
  {
    "name": "instagram_following",
    "category": "instagram",
    "methodName": "following"
  },
  {
    "name": "instagram_hashtag_analytics",
    "category": "instagram",
    "methodName": "hashtagAnalytics"
  },
  {
    "name": "instagram_hashtag_recent_posts",
    "category": "instagram",
    "methodName": "hashtagRecentPosts"
  },
  {
    "name": "instagram_hashtag_top_posts",
    "category": "instagram",
    "methodName": "hashtagTopPosts"
  },
  {
    "name": "instagram_highlight_detail",
    "category": "instagram",
    "methodName": "highlightDetail"
  },
  {
    "name": "instagram_location_details",
    "category": "instagram",
    "methodName": "locationDetails"
  },
  {
    "name": "instagram_location_posts",
    "category": "instagram",
    "methodName": "locationPosts"
  },
  {
    "name": "instagram_media_download",
    "category": "instagram",
    "methodName": "mediaDownload"
  },
  {
    "name": "instagram_media_transcript",
    "category": "instagram",
    "methodName": "mediaTranscript"
  },
  {
    "name": "instagram_post",
    "category": "instagram",
    "methodName": "post"
  },
  {
    "name": "instagram_post_comments",
    "category": "instagram",
    "methodName": "postComments"
  },
  {
    "name": "instagram_post_likers",
    "category": "instagram",
    "methodName": "postLikers"
  },
  {
    "name": "instagram_profile_contact",
    "category": "instagram",
    "methodName": "profileContact"
  },
  {
    "name": "instagram_profile_content",
    "category": "instagram",
    "methodName": "profileContent"
  },
  {
    "name": "instagram_profile_details",
    "category": "instagram",
    "methodName": "profileDetails"
  },
  {
    "name": "instagram_reel_transcript",
    "category": "instagram",
    "methodName": "reelTranscript"
  },
  {
    "name": "instagram_reels_search",
    "category": "instagram",
    "methodName": "reelsSearch"
  },
  {
    "name": "instagram_search",
    "category": "instagram",
    "methodName": "search"
  },
  {
    "name": "instagram_search_audio",
    "category": "instagram",
    "methodName": "searchAudio"
  },
  {
    "name": "instagram_search_followers",
    "category": "instagram",
    "methodName": "searchFollowers"
  },
  {
    "name": "instagram_search_following",
    "category": "instagram",
    "methodName": "searchFollowing"
  },
  {
    "name": "instagram_search_hashtag",
    "category": "instagram",
    "methodName": "searchHashtag"
  },
  {
    "name": "instagram_search_locations",
    "category": "instagram",
    "methodName": "searchLocations"
  },
  {
    "name": "instagram_search_profiles",
    "category": "instagram",
    "methodName": "searchProfiles"
  },
  {
    "name": "instagram_search_profiles_contact",
    "category": "instagram",
    "methodName": "searchProfilesContact"
  },
  {
    "name": "instagram_similar_profiles",
    "category": "instagram",
    "methodName": "similarProfiles"
  },
  {
    "name": "instagram_stories_full",
    "category": "instagram",
    "methodName": "storiesFull"
  },
  {
    "name": "instagram_stories_thin",
    "category": "instagram",
    "methodName": "storiesThin"
  },
  {
    "name": "instagram_story",
    "category": "instagram",
    "methodName": "story"
  },
  {
    "name": "instagram_suggested_profiles",
    "category": "instagram",
    "methodName": "suggestedProfiles"
  },
  {
    "name": "instagram_tagged_posts",
    "category": "instagram",
    "methodName": "taggedPosts"
  },
  {
    "name": "instagram_trending_reels",
    "category": "instagram",
    "methodName": "trendingReels"
  },
  {
    "name": "instagram_user_highlights",
    "category": "instagram",
    "methodName": "userHighlights"
  },
  {
    "name": "instagram_user_posts",
    "category": "instagram",
    "methodName": "userPosts"
  },
  {
    "name": "instagram_user_reels",
    "category": "instagram",
    "methodName": "userReels"
  },
  {
    "name": "instagram_user_reels_logged_in",
    "category": "instagram",
    "methodName": "userReelsLoggedIn"
  },
  {
    "name": "instagram_user_reposts",
    "category": "instagram",
    "methodName": "userReposts"
  },
  {
    "name": "instagram_web_reels_search",
    "category": "instagram",
    "methodName": "webReelsSearch"
  },
  {
    "name": "lead_list_enrich",
    "category": "leads",
    "methodName": "enrich"
  },
  {
    "name": "lead_list_enrich_cancel",
    "category": "leadLists",
    "methodName": "leadListEnrichCancel"
  },
  {
    "name": "lead_list_enrich_status",
    "category": "leads",
    "methodName": "enrichStatus"
  },
  {
    "name": "lead_list_import",
    "category": "leads",
    "methodName": "import"
  },
  {
    "name": "lead_list_upload_start",
    "category": "leads",
    "methodName": "uploadStart"
  },
  {
    "name": "library-ingest",
    "category": "library",
    "methodName": "ingest"
  },
  {
    "name": "linkedin_ad",
    "category": "linkedin",
    "methodName": "ad"
  },
  {
    "name": "linkedin_ads",
    "category": "linkedin",
    "methodName": "ads"
  },
  {
    "name": "linkedin_ads_search",
    "category": "linkedin",
    "methodName": "adsSearch"
  },
  {
    "name": "linkedin_article",
    "category": "linkedin",
    "methodName": "article"
  },
  {
    "name": "linkedin_comment_reactions",
    "category": "linkedin",
    "methodName": "commentReactions"
  },
  {
    "name": "linkedin_comment_replies",
    "category": "linkedin",
    "methodName": "commentReplies"
  },
  {
    "name": "linkedin_company",
    "category": "linkedin",
    "methodName": "company"
  },
  {
    "name": "linkedin_company_employees",
    "category": "linkedin",
    "methodName": "companyEmployees"
  },
  {
    "name": "linkedin_company_posts",
    "category": "linkedin",
    "methodName": "companyPosts"
  },
  {
    "name": "linkedin_company_posts_thin",
    "category": "linkedin",
    "methodName": "companyPostsThin"
  },
  {
    "name": "linkedin_company_thin",
    "category": "linkedin",
    "methodName": "companyThin"
  },
  {
    "name": "linkedin_email",
    "category": "linkedin",
    "methodName": "email"
  },
  {
    "name": "linkedin_group",
    "category": "linkedin",
    "methodName": "group"
  },
  {
    "name": "linkedin_group_posts",
    "category": "linkedin",
    "methodName": "groupPosts"
  },
  {
    "name": "linkedin_job",
    "category": "linkedin",
    "methodName": "job"
  },
  {
    "name": "linkedin_jobs",
    "category": "linkedin",
    "methodName": "jobs"
  },
  {
    "name": "linkedin_jobs_thin",
    "category": "linkedin",
    "methodName": "jobsThin"
  },
  {
    "name": "linkedin_post",
    "category": "linkedin",
    "methodName": "post"
  },
  {
    "name": "linkedin_post_comments",
    "category": "linkedin",
    "methodName": "postComments"
  },
  {
    "name": "linkedin_post_reactions",
    "category": "linkedin",
    "methodName": "postReactions"
  },
  {
    "name": "linkedin_post_transcript",
    "category": "linkedin",
    "methodName": "postTranscript"
  },
  {
    "name": "linkedin_profile",
    "category": "linkedin",
    "methodName": "profile"
  },
  {
    "name": "linkedin_profile_comments",
    "category": "linkedin",
    "methodName": "profileComments"
  },
  {
    "name": "linkedin_profile_posts_full",
    "category": "linkedin",
    "methodName": "profilePostsFull"
  },
  {
    "name": "linkedin_profile_posts_thin",
    "category": "linkedin",
    "methodName": "profilePostsThin"
  },
  {
    "name": "linkedin_profile_reactions",
    "category": "linkedin",
    "methodName": "profileReactions"
  },
  {
    "name": "linkedin_profile_thin",
    "category": "linkedin",
    "methodName": "profileThin"
  },
  {
    "name": "linkedin_search_companies",
    "category": "linkedin",
    "methodName": "searchCompanies"
  },
  {
    "name": "linkedin_search_groups",
    "category": "linkedin",
    "methodName": "searchGroups"
  },
  {
    "name": "linkedin_search_leads",
    "category": "linkedin",
    "methodName": "searchLeads"
  },
  {
    "name": "linkedin_search_posts",
    "category": "linkedin",
    "methodName": "searchPosts"
  },
  {
    "name": "linkedin_search_posts_full",
    "category": "linkedin",
    "methodName": "searchPostsFull"
  },
  {
    "name": "linkedin_search_profiles",
    "category": "linkedin",
    "methodName": "searchProfiles"
  },
  {
    "name": "linkedin_search_profiles_email",
    "category": "linkedin",
    "methodName": "searchProfilesEmail"
  },
  {
    "name": "linkedin_search_profiles_thin",
    "category": "linkedin",
    "methodName": "searchProfilesThin"
  },
  {
    "name": "linkedin_search_services",
    "category": "linkedin",
    "methodName": "searchServices"
  },
  {
    "name": "list_artifact_templates",
    "category": "artifacts",
    "methodName": "listArtifactTemplates"
  },
  {
    "name": "list_service_connections",
    "category": "connections",
    "methodName": "listServiceConnections"
  },
  {
    "name": "list-channel-members",
    "category": "channels",
    "methodName": "listChannelMembers"
  },
  {
    "name": "list-channel-messages",
    "category": "channels",
    "methodName": "listChannelMessages"
  },
  {
    "name": "list-local-sourcebook-tags",
    "category": "directory",
    "methodName": "listLocalSourcebookTags"
  },
  {
    "name": "list-memory-tags",
    "category": "tags",
    "methodName": "listMemoryTags"
  },
  {
    "name": "list-shared-with-me",
    "category": "vaults",
    "methodName": "listSharedWithMe"
  },
  {
    "name": "list-vaults",
    "category": "vaults",
    "methodName": "listVaults"
  },
  {
    "name": "list-webhooks",
    "category": "webhooks",
    "methodName": "listWebhooks"
  },
  {
    "name": "local_sourcebook_refresh",
    "category": "directory",
    "methodName": "localSourcebookRefresh"
  },
  {
    "name": "local_sourcebook_submission_status",
    "category": "directory",
    "methodName": "localSourcebookSubmissionStatus"
  },
  {
    "name": "local-sourcebook-capture",
    "category": "directory",
    "methodName": "localSourcebookCapture"
  },
  {
    "name": "location_markets",
    "category": "directory",
    "methodName": "locationMarkets"
  },
  {
    "name": "map_site_urls",
    "category": "web",
    "methodName": "mapSiteUrls"
  },
  {
    "name": "map_wayback_snapshots",
    "category": "web",
    "methodName": "mapWaybackSnapshots"
  },
  {
    "name": "maps_place_intel",
    "category": "maps",
    "methodName": "placeIntel"
  },
  {
    "name": "maps_place_resume",
    "category": "maps",
    "methodName": "placeResume"
  },
  {
    "name": "maps_place_status",
    "category": "maps",
    "methodName": "placeStatus"
  },
  {
    "name": "maps_search",
    "category": "maps",
    "methodName": "search"
  },
  {
    "name": "memory-backlinks",
    "category": "graph",
    "methodName": "memoryBacklinks"
  },
  {
    "name": "memory-capture",
    "category": "capture",
    "methodName": "memoryCapture"
  },
  {
    "name": "memory-export",
    "category": "memory",
    "methodName": "export"
  },
  {
    "name": "memory-get",
    "category": "memory",
    "methodName": "get"
  },
  {
    "name": "memory-graph-path",
    "category": "graph",
    "methodName": "memoryGraphPath"
  },
  {
    "name": "memory-graph-universe",
    "category": "graph",
    "methodName": "memoryGraphUniverse"
  },
  {
    "name": "memory-list",
    "category": "memory",
    "methodName": "list"
  },
  {
    "name": "memory-outline",
    "category": "memory",
    "methodName": "outline"
  },
  {
    "name": "memory-put",
    "category": "memory",
    "methodName": "put"
  },
  {
    "name": "memory-questions",
    "category": "capture",
    "methodName": "memoryQuestions"
  },
  {
    "name": "memory-search",
    "category": "memory",
    "methodName": "search"
  },
  {
    "name": "memory-suggest",
    "category": "memory",
    "methodName": "suggest"
  },
  {
    "name": "memory-upload",
    "category": "memory",
    "methodName": "upload"
  },
  {
    "name": "merge-memory-tags",
    "category": "tags",
    "methodName": "mergeMemoryTags"
  },
  {
    "name": "meta_ad_creative_media",
    "category": "connections",
    "methodName": "metaAdCreativeMedia"
  },
  {
    "name": "my-mentions",
    "category": "channels",
    "methodName": "myMentions"
  },
  {
    "name": "news_search",
    "category": "search",
    "methodName": "newsSearch"
  },
  {
    "name": "poll-channel",
    "category": "channels",
    "methodName": "pollChannel"
  },
  {
    "name": "post-message",
    "category": "channels",
    "methodName": "postMessage"
  },
  {
    "name": "prepare-local-sourcebook-write",
    "category": "directory",
    "methodName": "prepareLocalSourcebookWrite"
  },
  {
    "name": "prepare-memory-write",
    "category": "capture",
    "methodName": "prepareMemoryWrite"
  },
  {
    "name": "provision-defaults",
    "category": "vaults",
    "methodName": "provisionDefaults"
  },
  {
    "name": "query_fanout_workflow",
    "category": "workflows",
    "methodName": "queryFanout"
  },
  {
    "name": "rank_tracker_workflow",
    "category": "workflows",
    "methodName": "rankTracker"
  },
  {
    "name": "react-message",
    "category": "channels",
    "methodName": "reactMessage"
  },
  {
    "name": "read_service_connection",
    "category": "connections",
    "methodName": "readServiceConnection"
  },
  {
    "name": "record-fact",
    "category": "facts",
    "methodName": "recordFact"
  },
  {
    "name": "reddit_thread",
    "category": "reddit",
    "methodName": "thread"
  },
  {
    "name": "reddit_trending",
    "category": "reddit",
    "methodName": "trending"
  },
  {
    "name": "remove-channel-member",
    "category": "channels",
    "methodName": "removeChannelMember"
  },
  {
    "name": "renew_connected_data_download",
    "category": "connections",
    "methodName": "renewConnectedDataDownload"
  },
  {
    "name": "renew_editorial_reading_room_download",
    "category": "editorial",
    "methodName": "renewReadingRoomDownload"
  },
  {
    "name": "reply-message",
    "category": "channels",
    "methodName": "replyMessage"
  },
  {
    "name": "report_artifact_read",
    "category": "artifacts",
    "methodName": "read"
  },
  {
    "name": "research-organization-capture",
    "category": "research",
    "methodName": "organizationCapture"
  },
  {
    "name": "research-organization-get",
    "category": "research",
    "methodName": "organizationGet"
  },
  {
    "name": "research-organization-search",
    "category": "research",
    "methodName": "organizationSearch"
  },
  {
    "name": "research-person-capture",
    "category": "research",
    "methodName": "personCapture"
  },
  {
    "name": "research-person-get",
    "category": "research",
    "methodName": "personGet"
  },
  {
    "name": "research-person-search",
    "category": "research",
    "methodName": "personSearch"
  },
  {
    "name": "resolve-local-sourcebook-tags",
    "category": "directory",
    "methodName": "resolveLocalSourcebookTags"
  },
  {
    "name": "resolve-memory-tags",
    "category": "tags",
    "methodName": "resolveMemoryTags"
  },
  {
    "name": "revoke-chat-link",
    "category": "access",
    "methodName": "revokeChatLink"
  },
  {
    "name": "revoke-vault-app-link",
    "category": "access",
    "methodName": "revokeVaultAppLink"
  },
  {
    "name": "revoke-webhook",
    "category": "webhooks",
    "methodName": "revokeWebhook"
  },
  {
    "name": "route-memory",
    "category": "vaults",
    "methodName": "routeMemory"
  },
  {
    "name": "search_serp",
    "category": "search",
    "methodName": "searchSerp"
  },
  {
    "name": "search_serp_status",
    "category": "other",
    "methodName": "searchSerpStatus"
  },
  {
    "name": "serp_identity_create",
    "category": "search",
    "methodName": "serpIdentityCreate"
  },
  {
    "name": "serp_identity_delete",
    "category": "search",
    "methodName": "serpIdentityDelete"
  },
  {
    "name": "serp_identity_list",
    "category": "search",
    "methodName": "serpIdentityList"
  },
  {
    "name": "set-agent-identity",
    "category": "access",
    "methodName": "setAgentIdentity"
  },
  {
    "name": "site_export_image",
    "category": "web",
    "methodName": "siteExportImage"
  },
  {
    "name": "site_export_read",
    "category": "web",
    "methodName": "siteExportRead"
  },
  {
    "name": "slack_send_message",
    "category": "connections",
    "methodName": "slackSendMessage"
  },
  {
    "name": "storage-usage",
    "category": "storage",
    "methodName": "usage"
  },
  {
    "name": "table-create",
    "category": "tables",
    "methodName": "create"
  },
  {
    "name": "table-delete-rows",
    "category": "tables",
    "methodName": "deleteRows"
  },
  {
    "name": "table-describe",
    "category": "tables",
    "methodName": "describe"
  },
  {
    "name": "table-drop",
    "category": "tables",
    "methodName": "drop"
  },
  {
    "name": "table-insert-rows",
    "category": "tables",
    "methodName": "insertRows"
  },
  {
    "name": "table-list",
    "category": "tables",
    "methodName": "list"
  },
  {
    "name": "table-query",
    "category": "tables",
    "methodName": "query"
  },
  {
    "name": "temporal-recall",
    "category": "recall",
    "methodName": "temporalRecall"
  },
  {
    "name": "test_service_connection",
    "category": "connections",
    "methodName": "testServiceConnection"
  },
  {
    "name": "tiktok_video_transcribe",
    "category": "other",
    "methodName": "tiktokVideoTranscribe"
  },
  {
    "name": "trustpilot_reviews",
    "category": "reviews",
    "methodName": "trustpilotReviews"
  },
  {
    "name": "twitter_article",
    "category": "twitter",
    "methodName": "article"
  },
  {
    "name": "twitter_community",
    "category": "twitter",
    "methodName": "community"
  },
  {
    "name": "twitter_community_tweets",
    "category": "twitter",
    "methodName": "communityTweets"
  },
  {
    "name": "twitter_followers",
    "category": "twitter",
    "methodName": "followers"
  },
  {
    "name": "twitter_following",
    "category": "twitter",
    "methodName": "following"
  },
  {
    "name": "twitter_profile",
    "category": "twitter",
    "methodName": "profile"
  },
  {
    "name": "twitter_replies",
    "category": "twitter",
    "methodName": "replies"
  },
  {
    "name": "twitter_search",
    "category": "twitter",
    "methodName": "search"
  },
  {
    "name": "twitter_search_communities",
    "category": "twitter",
    "methodName": "searchCommunities"
  },
  {
    "name": "twitter_search_users",
    "category": "twitter",
    "methodName": "searchUsers"
  },
  {
    "name": "twitter_thread",
    "category": "twitter",
    "methodName": "thread"
  },
  {
    "name": "twitter_trends",
    "category": "twitter",
    "methodName": "trends"
  },
  {
    "name": "twitter_tweet",
    "category": "twitter",
    "methodName": "tweet"
  },
  {
    "name": "twitter_tweet_transcript",
    "category": "twitter",
    "methodName": "tweetTranscript"
  },
  {
    "name": "twitter_user_posts",
    "category": "twitter",
    "methodName": "userPosts"
  },
  {
    "name": "twitter_user_tweets",
    "category": "twitter",
    "methodName": "userTweets"
  },
  {
    "name": "update_artifact_template",
    "category": "artifacts",
    "methodName": "updateArtifactTemplate"
  },
  {
    "name": "upsert-memory-tag",
    "category": "tags",
    "methodName": "upsertMemoryTag"
  },
  {
    "name": "validate-local-sourcebook-write",
    "category": "directory",
    "methodName": "validateLocalSourcebookWrite"
  },
  {
    "name": "validate-memory-write",
    "category": "capture",
    "methodName": "validateMemoryWrite"
  },
  {
    "name": "video_frame_analysis",
    "category": "video",
    "methodName": "frameAnalysis"
  },
  {
    "name": "video_frame_analysis_status",
    "category": "video",
    "methodName": "frameAnalysisStatus"
  },
  {
    "name": "video-analyze-start",
    "category": "video",
    "methodName": "analyzeStart"
  },
  {
    "name": "video-analyze-status",
    "category": "video",
    "methodName": "analyzeStatus"
  },
  {
    "name": "workflow_artifact_read",
    "category": "workflows",
    "methodName": "artifactRead"
  },
  {
    "name": "workflow_list",
    "category": "workflows",
    "methodName": "list"
  },
  {
    "name": "workflow_run",
    "category": "workflows",
    "methodName": "run"
  },
  {
    "name": "workflow_status",
    "category": "workflows",
    "methodName": "status"
  },
  {
    "name": "workflow_step",
    "category": "workflows",
    "methodName": "step"
  },
  {
    "name": "workflow_suggest",
    "category": "workflows",
    "methodName": "suggest"
  },
  {
    "name": "youtube_harvest",
    "category": "youtube",
    "methodName": "harvest"
  },
  {
    "name": "youtube_transcribe",
    "category": "youtube",
    "methodName": "transcribe"
  },
  {
    "name": "zillow_agent",
    "category": "zillow",
    "methodName": "agent"
  },
  {
    "name": "zillow_property",
    "category": "zillow",
    "methodName": "property"
  },
  {
    "name": "zillow_search",
    "category": "zillow",
    "methodName": "search"
  },
  {
    "name": "zoom_create_meeting",
    "category": "connections",
    "methodName": "zoomCreateMeeting"
  }
] as const
export const MCP_TOOL_COUNT = MCP_TOOL_BINDINGS.length

export class AccessNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async acceptShare(input: AccessAcceptShare.Input): Promise<AccessAcceptShare.Output> {
    return this.callTool('access-accept-share', input) as Promise<AccessAcceptShare.Output>
  }

  async approveSender(input: AccessApproveSender.Input): Promise<AccessApproveSender.Output> {
    return this.callTool('access-approve-sender', input) as Promise<AccessApproveSender.Output>
  }

  async declineShare(input: AccessDeclineShare.Input): Promise<AccessDeclineShare.Output> {
    return this.callTool('access-decline-share', input) as Promise<AccessDeclineShare.Output>
  }

  async inboxSettings(input: AccessInboxSettings.Input): Promise<AccessInboxSettings.Output> {
    return this.callTool('access-inbox-settings', input) as Promise<AccessInboxSettings.Output>
  }

  async inviteAccount(input: AccessInviteAccount.Input): Promise<AccessInviteAccount.Output> {
    return this.callTool('access-invite-account', input) as Promise<AccessInviteAccount.Output>
  }

  async listApprovedSenders(input: AccessListApprovedSenders.Input = {} as AccessListApprovedSenders.Input): Promise<AccessListApprovedSenders.Output> {
    return this.callTool('access-list-approved-senders', input) as Promise<AccessListApprovedSenders.Output>
  }

  async listKeys(input: AccessListKeys.Input = {} as AccessListKeys.Input): Promise<AccessListKeys.Output> {
    return this.callTool('access-list-keys', input) as Promise<AccessListKeys.Output>
  }

  async noteInbox(input: AccessNoteInbox.Input = {} as AccessNoteInbox.Input): Promise<AccessNoteInbox.Output> {
    return this.callTool('access-note-inbox', input) as Promise<AccessNoteInbox.Output>
  }

  async removeApprovedSender(input: AccessRemoveApprovedSender.Input): Promise<AccessRemoveApprovedSender.Output> {
    return this.callTool('access-remove-approved-sender', input) as Promise<AccessRemoveApprovedSender.Output>
  }

  async revokeKey(input: AccessRevokeKey.Input): Promise<AccessRevokeKey.Output> {
    return this.callTool('access-revoke-key', input) as Promise<AccessRevokeKey.Output>
  }

  async revokeShare(input: AccessRevokeShare.Input): Promise<AccessRevokeShare.Output> {
    return this.callTool('access-revoke-share', input) as Promise<AccessRevokeShare.Output>
  }

  async shareNote(input: AccessShareNote.Input): Promise<AccessShareNote.Output> {
    return this.callTool('access-share-note', input) as Promise<AccessShareNote.Output>
  }

  async shareVault(input: AccessShareVault.Input): Promise<AccessShareVault.Output> {
    return this.callTool('access-share-vault', input) as Promise<AccessShareVault.Output>
  }

  async swapVault(input: AccessSwapVault.Input): Promise<AccessSwapVault.Output> {
    return this.callTool('access-swap-vault', input) as Promise<AccessSwapVault.Output>
  }

  async switchAccount(input: AccessSwitchAccount.Input = {} as AccessSwitchAccount.Input): Promise<AccessSwitchAccount.Output> {
    return this.callTool('access-switch-account', input) as Promise<AccessSwitchAccount.Output>
  }

  async unlinkShare(input: AccessUnlinkShare.Input): Promise<AccessUnlinkShare.Output> {
    return this.callTool('access-unlink-share', input) as Promise<AccessUnlinkShare.Output>
  }

  async getChatLink(input: AccessGetChatLink.Input = {} as AccessGetChatLink.Input): Promise<AccessGetChatLink.Output> {
    return this.callTool('get-chat-link', input) as Promise<AccessGetChatLink.Output>
  }

  async getVaultAppLink(input: AccessGetVaultAppLink.Input = {} as AccessGetVaultAppLink.Input): Promise<AccessGetVaultAppLink.Output> {
    return this.callTool('get-vault-app-link', input) as Promise<AccessGetVaultAppLink.Output>
  }

  async revokeChatLink(input: AccessRevokeChatLink.Input = {} as AccessRevokeChatLink.Input): Promise<AccessRevokeChatLink.Output> {
    return this.callTool('revoke-chat-link', input) as Promise<AccessRevokeChatLink.Output>
  }

  async revokeVaultAppLink(input: AccessRevokeVaultAppLink.Input = {} as AccessRevokeVaultAppLink.Input): Promise<AccessRevokeVaultAppLink.Output> {
    return this.callTool('revoke-vault-app-link', input) as Promise<AccessRevokeVaultAppLink.Output>
  }

  async setAgentIdentity(input: AccessSetAgentIdentity.Input): Promise<AccessSetAgentIdentity.Output> {
    return this.callTool('set-agent-identity', input) as Promise<AccessSetAgentIdentity.Output>
  }
}

export class VaultsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async addVault(input: VaultsAddVault.Input): Promise<VaultsAddVault.Output> {
    return this.callTool('add-vault', input) as Promise<VaultsAddVault.Output>
  }

  async createSecureVault(input: VaultsCreateSecureVault.Input): Promise<VaultsCreateSecureVault.Output> {
    return this.callTool('create-secure-vault', input) as Promise<VaultsCreateSecureVault.Output>
  }

  async deleteVault(input: VaultsDeleteVault.Input): Promise<VaultsDeleteVault.Output> {
    return this.callTool('delete-vault', input) as Promise<VaultsDeleteVault.Output>
  }

  async getVaultContract(input: VaultsGetVaultContract.Input): Promise<VaultsGetVaultContract.Output> {
    return this.callTool('get-vault-contract', input) as Promise<VaultsGetVaultContract.Output>
  }

  async listSharedWithMe(input: VaultsListSharedWithMe.Input = {} as VaultsListSharedWithMe.Input): Promise<VaultsListSharedWithMe.Output> {
    return this.callTool('list-shared-with-me', input) as Promise<VaultsListSharedWithMe.Output>
  }

  async listVaults(input: VaultsListVaults.Input = {} as VaultsListVaults.Input): Promise<VaultsListVaults.Output> {
    return this.callTool('list-vaults', input) as Promise<VaultsListVaults.Output>
  }

  async provisionDefaults(input: VaultsProvisionDefaults.Input): Promise<VaultsProvisionDefaults.Output> {
    return this.callTool('provision-defaults', input) as Promise<VaultsProvisionDefaults.Output>
  }

  async routeMemory(input: VaultsRouteMemory.Input): Promise<VaultsRouteMemory.Output> {
    return this.callTool('route-memory', input) as Promise<VaultsRouteMemory.Output>
  }
}

export class OtherNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async aiVisibilityReportGuide(input: OtherAiVisibilityReportGuide.Input = {} as OtherAiVisibilityReportGuide.Input): Promise<OtherAiVisibilityReportGuide.Output> {
    return this.callTool('ai_visibility_report_guide', input) as Promise<OtherAiVisibilityReportGuide.Output>
  }

  async createAiVisibilityReport(input: OtherCreateAiVisibilityReport.Input): Promise<OtherCreateAiVisibilityReport.Output> {
    return this.callTool('create_ai_visibility_report', input) as Promise<OtherCreateAiVisibilityReport.Output>
  }

  async extractUrlStatus(input: OtherExtractUrlStatus.Input): Promise<OtherExtractUrlStatus.Output> {
    return this.callTool('extract_url_status', input) as Promise<OtherExtractUrlStatus.Output>
  }

  async harvestPaaStart(input: OtherHarvestPaaStart.Input): Promise<OtherHarvestPaaStart.Output> {
    return this.callTool('harvest_paa_start', input) as Promise<OtherHarvestPaaStart.Output>
  }

  async harvestPaaStatus(input: OtherHarvestPaaStatus.Input): Promise<OtherHarvestPaaStatus.Output> {
    return this.callTool('harvest_paa_status', input) as Promise<OtherHarvestPaaStatus.Output>
  }

  async searchSerpStatus(input: OtherSearchSerpStatus.Input): Promise<OtherSearchSerpStatus.Output> {
    return this.callTool('search_serp_status', input) as Promise<OtherSearchSerpStatus.Output>
  }

  async tiktokVideoTranscribe(input: OtherTiktokVideoTranscribe.Input): Promise<OtherTiktokVideoTranscribe.Output> {
    return this.callTool('tiktok_video_transcribe', input) as Promise<OtherTiktokVideoTranscribe.Output>
  }
}

export class AmazonNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async bestsellers(input: AmazonBestsellers.Input): Promise<AmazonBestsellers.Output> {
    return this.callTool('amazon_bestsellers', input) as Promise<AmazonBestsellers.Output>
  }

  async deals(input: AmazonDeals.Input = {} as AmazonDeals.Input): Promise<AmazonDeals.Output> {
    return this.callTool('amazon_deals', input) as Promise<AmazonDeals.Output>
  }

  async offers(input: AmazonOffers.Input): Promise<AmazonOffers.Output> {
    return this.callTool('amazon_offers', input) as Promise<AmazonOffers.Output>
  }

  async product(input: AmazonProduct.Input): Promise<AmazonProduct.Output> {
    return this.callTool('amazon_product', input) as Promise<AmazonProduct.Output>
  }

  async productsByAsin(input: AmazonProductsByAsin.Input): Promise<AmazonProductsByAsin.Output> {
    return this.callTool('amazon_products_by_asin', input) as Promise<AmazonProductsByAsin.Output>
  }

  async reviews(input: AmazonReviews.Input): Promise<AmazonReviews.Output> {
    return this.callTool('amazon_reviews', input) as Promise<AmazonReviews.Output>
  }

  async search(input: AmazonSearch.Input): Promise<AmazonSearch.Output> {
    return this.callTool('amazon_search', input) as Promise<AmazonSearch.Output>
  }

  async seller(input: AmazonSeller.Input): Promise<AmazonSeller.Output> {
    return this.callTool('amazon_seller', input) as Promise<AmazonSeller.Output>
  }

  async sellerProducts(input: AmazonSellerProducts.Input): Promise<AmazonSellerProducts.Output> {
    return this.callTool('amazon_seller_products', input) as Promise<AmazonSellerProducts.Output>
  }
}

export class AnalyticsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async applySiteSetup(input: AnalyticsApplySiteSetup.Input): Promise<AnalyticsApplySiteSetup.Output> {
    return this.callTool('analytics_apply_site_setup', input) as Promise<AnalyticsApplySiteSetup.Output>
  }

  async archiveEventDefinition(input: AnalyticsArchiveEventDefinition.Input): Promise<AnalyticsArchiveEventDefinition.Output> {
    return this.callTool('analytics_archive_event_definition', input) as Promise<AnalyticsArchiveEventDefinition.Output>
  }

  async commitCrmImport(input: AnalyticsCommitCrmImport.Input): Promise<AnalyticsCommitCrmImport.Output> {
    return this.callTool('analytics_commit_crm_import', input) as Promise<AnalyticsCommitCrmImport.Output>
  }

  async createActivationDestination(input: AnalyticsCreateActivationDestination.Input): Promise<AnalyticsCreateActivationDestination.Output> {
    return this.callTool('analytics_create_activation_destination', input) as Promise<AnalyticsCreateActivationDestination.Output>
  }

  async createCampaignLink(input: AnalyticsCreateCampaignLink.Input): Promise<AnalyticsCreateCampaignLink.Output> {
    return this.callTool('analytics_create_campaign_link', input) as Promise<AnalyticsCreateCampaignLink.Output>
  }

  async createConversionRule(input: AnalyticsCreateConversionRule.Input): Promise<AnalyticsCreateConversionRule.Output> {
    return this.callTool('analytics_create_conversion_rule', input) as Promise<AnalyticsCreateConversionRule.Output>
  }

  async createEventDefinition(input: AnalyticsCreateEventDefinition.Input): Promise<AnalyticsCreateEventDefinition.Output> {
    return this.callTool('analytics_create_event_definition', input) as Promise<AnalyticsCreateEventDefinition.Output>
  }

  async createExperiment(input: AnalyticsCreateExperiment.Input): Promise<AnalyticsCreateExperiment.Output> {
    return this.callTool('analytics_create_experiment', input) as Promise<AnalyticsCreateExperiment.Output>
  }

  async createExport(input: AnalyticsCreateExport.Input): Promise<AnalyticsCreateExport.Output> {
    return this.callTool('analytics_create_export', input) as Promise<AnalyticsCreateExport.Output>
  }

  async createForm(input: AnalyticsCreateForm.Input): Promise<AnalyticsCreateForm.Output> {
    return this.callTool('analytics_create_form', input) as Promise<AnalyticsCreateForm.Output>
  }

  async createFunnel(input: AnalyticsCreateFunnel.Input): Promise<AnalyticsCreateFunnel.Output> {
    return this.callTool('analytics_create_funnel', input) as Promise<AnalyticsCreateFunnel.Output>
  }

  async createLeadScore(input: AnalyticsCreateLeadScore.Input): Promise<AnalyticsCreateLeadScore.Output> {
    return this.callTool('analytics_create_lead_score', input) as Promise<AnalyticsCreateLeadScore.Output>
  }

  async createPostPurchaseSurvey(input: AnalyticsCreatePostPurchaseSurvey.Input): Promise<AnalyticsCreatePostPurchaseSurvey.Output> {
    return this.callTool('analytics_create_post_purchase_survey', input) as Promise<AnalyticsCreatePostPurchaseSurvey.Output>
  }

  async createPredictionTarget(input: AnalyticsCreatePredictionTarget.Input): Promise<AnalyticsCreatePredictionTarget.Output> {
    return this.callTool('analytics_create_prediction_target', input) as Promise<AnalyticsCreatePredictionTarget.Output>
  }

  async createSavedView(input: AnalyticsCreateSavedView.Input): Promise<AnalyticsCreateSavedView.Output> {
    return this.callTool('analytics_create_saved_view', input) as Promise<AnalyticsCreateSavedView.Output>
  }

  async deletePrivacySubject(input: AnalyticsDeletePrivacySubject.Input): Promise<AnalyticsDeletePrivacySubject.Output> {
    return this.callTool('analytics_delete_privacy_subject', input) as Promise<AnalyticsDeletePrivacySubject.Output>
  }

  async deleteSavedView(input: AnalyticsDeleteSavedView.Input): Promise<AnalyticsDeleteSavedView.Output> {
    return this.callTool('analytics_delete_saved_view', input) as Promise<AnalyticsDeleteSavedView.Output>
  }

  async discoverActivationAssets(input: AnalyticsDiscoverActivationAssets.Input): Promise<AnalyticsDiscoverActivationAssets.Output> {
    return this.callTool('analytics_discover_activation_assets', input) as Promise<AnalyticsDiscoverActivationAssets.Output>
  }

  async exportCrmCsv(input: AnalyticsExportCrmCsv.Input): Promise<AnalyticsExportCrmCsv.Output> {
    return this.callTool('analytics_export_crm_csv', input) as Promise<AnalyticsExportCrmCsv.Output>
  }

  async exportGoogleAdsCsv(input: AnalyticsExportGoogleAdsCsv.Input): Promise<AnalyticsExportGoogleAdsCsv.Output> {
    return this.callTool('analytics_export_google_ads_csv', input) as Promise<AnalyticsExportGoogleAdsCsv.Output>
  }

  async exportMetaTechnical(input: AnalyticsExportMetaTechnical.Input): Promise<AnalyticsExportMetaTechnical.Output> {
    return this.callTool('analytics_export_meta_technical', input) as Promise<AnalyticsExportMetaTechnical.Output>
  }

  async exportPrivacySubject(input: AnalyticsExportPrivacySubject.Input): Promise<AnalyticsExportPrivacySubject.Output> {
    return this.callTool('analytics_export_privacy_subject', input) as Promise<AnalyticsExportPrivacySubject.Output>
  }

  async getAcquisition(input: AnalyticsGetAcquisition.Input): Promise<AnalyticsGetAcquisition.Output> {
    return this.callTool('analytics_get_acquisition', input) as Promise<AnalyticsGetAcquisition.Output>
  }

  async getAttributionMethodology(input: AnalyticsGetAttributionMethodology.Input): Promise<AnalyticsGetAttributionMethodology.Output> {
    return this.callTool('analytics_get_attribution_methodology', input) as Promise<AnalyticsGetAttributionMethodology.Output>
  }

  async getBusinessMetrics(input: AnalyticsGetBusinessMetrics.Input): Promise<AnalyticsGetBusinessMetrics.Output> {
    return this.callTool('analytics_get_business_metrics', input) as Promise<AnalyticsGetBusinessMetrics.Output>
  }

  async getCandidateCoverage(input: AnalyticsGetCandidateCoverage.Input): Promise<AnalyticsGetCandidateCoverage.Output> {
    return this.callTool('analytics_get_candidate_coverage', input) as Promise<AnalyticsGetCandidateCoverage.Output>
  }

  async getChannelBreakdown(input: AnalyticsGetChannelBreakdown.Input): Promise<AnalyticsGetChannelBreakdown.Output> {
    return this.callTool('analytics_get_channel_breakdown', input) as Promise<AnalyticsGetChannelBreakdown.Output>
  }

  async getConsentCoverage(input: AnalyticsGetConsentCoverage.Input): Promise<AnalyticsGetConsentCoverage.Output> {
    return this.callTool('analytics_get_consent_coverage', input) as Promise<AnalyticsGetConsentCoverage.Output>
  }

  async getContent(input: AnalyticsGetContent.Input): Promise<AnalyticsGetContent.Output> {
    return this.callTool('analytics_get_content', input) as Promise<AnalyticsGetContent.Output>
  }

  async getConversions(input: AnalyticsGetConversions.Input): Promise<AnalyticsGetConversions.Output> {
    return this.callTool('analytics_get_conversions', input) as Promise<AnalyticsGetConversions.Output>
  }

  async getCoverage(input: AnalyticsGetCoverage.Input): Promise<AnalyticsGetCoverage.Output> {
    return this.callTool('analytics_get_coverage', input) as Promise<AnalyticsGetCoverage.Output>
  }

  async getDimensions(input: AnalyticsGetDimensions.Input): Promise<AnalyticsGetDimensions.Output> {
    return this.callTool('analytics_get_dimensions', input) as Promise<AnalyticsGetDimensions.Output>
  }

  async getEntitlement(input: AnalyticsGetEntitlement.Input = {} as AnalyticsGetEntitlement.Input): Promise<AnalyticsGetEntitlement.Output> {
    return this.callTool('analytics_get_entitlement', input) as Promise<AnalyticsGetEntitlement.Output>
  }

  async getEvents(input: AnalyticsGetEvents.Input): Promise<AnalyticsGetEvents.Output> {
    return this.callTool('analytics_get_events', input) as Promise<AnalyticsGetEvents.Output>
  }

  async getExperiment(input: AnalyticsGetExperiment.Input): Promise<AnalyticsGetExperiment.Output> {
    return this.callTool('analytics_get_experiment', input) as Promise<AnalyticsGetExperiment.Output>
  }

  async getForecast(input: AnalyticsGetForecast.Input): Promise<AnalyticsGetForecast.Output> {
    return this.callTool('analytics_get_forecast', input) as Promise<AnalyticsGetForecast.Output>
  }

  async getFunnel(input: AnalyticsGetFunnel.Input): Promise<AnalyticsGetFunnel.Output> {
    return this.callTool('analytics_get_funnel', input) as Promise<AnalyticsGetFunnel.Output>
  }

  async getHealth(input: AnalyticsGetHealth.Input): Promise<AnalyticsGetHealth.Output> {
    return this.callTool('analytics_get_health', input) as Promise<AnalyticsGetHealth.Output>
  }

  async getImpactReport(input: AnalyticsGetImpactReport.Input): Promise<AnalyticsGetImpactReport.Output> {
    return this.callTool('analytics_get_impact_report', input) as Promise<AnalyticsGetImpactReport.Output>
  }

  async getOnboardingState(input: AnalyticsGetOnboardingState.Input): Promise<AnalyticsGetOnboardingState.Output> {
    return this.callTool('analytics_get_onboarding_state', input) as Promise<AnalyticsGetOnboardingState.Output>
  }

  async getOverview(input: AnalyticsGetOverview.Input): Promise<AnalyticsGetOverview.Output> {
    return this.callTool('analytics_get_overview', input) as Promise<AnalyticsGetOverview.Output>
  }

  async getPaths(input: AnalyticsGetPaths.Input): Promise<AnalyticsGetPaths.Output> {
    return this.callTool('analytics_get_paths', input) as Promise<AnalyticsGetPaths.Output>
  }

  async getPersonJourney(input: AnalyticsGetPersonJourney.Input): Promise<AnalyticsGetPersonJourney.Output> {
    return this.callTool('analytics_get_person_journey', input) as Promise<AnalyticsGetPersonJourney.Output>
  }

  async getPostPurchaseSurveyReport(input: AnalyticsGetPostPurchaseSurveyReport.Input): Promise<AnalyticsGetPostPurchaseSurveyReport.Output> {
    return this.callTool('analytics_get_post_purchase_survey_report', input) as Promise<AnalyticsGetPostPurchaseSurveyReport.Output>
  }

  async getPredictionEligibility(input: AnalyticsGetPredictionEligibility.Input): Promise<AnalyticsGetPredictionEligibility.Output> {
    return this.callTool('analytics_get_prediction_eligibility', input) as Promise<AnalyticsGetPredictionEligibility.Output>
  }

  async getSessionTimeline(input: AnalyticsGetSessionTimeline.Input): Promise<AnalyticsGetSessionTimeline.Output> {
    return this.callTool('analytics_get_session_timeline', input) as Promise<AnalyticsGetSessionTimeline.Output>
  }

  async getTimeseries(input: AnalyticsGetTimeseries.Input): Promise<AnalyticsGetTimeseries.Output> {
    return this.callTool('analytics_get_timeseries', input) as Promise<AnalyticsGetTimeseries.Output>
  }

  async getViewEvidenceStatus(input: AnalyticsGetViewEvidenceStatus.Input): Promise<AnalyticsGetViewEvidenceStatus.Output> {
    return this.callTool('analytics_get_view_evidence_status', input) as Promise<AnalyticsGetViewEvidenceStatus.Output>
  }

  async getVisitorJourney(input: AnalyticsGetVisitorJourney.Input): Promise<AnalyticsGetVisitorJourney.Output> {
    return this.callTool('analytics_get_visitor_journey', input) as Promise<AnalyticsGetVisitorJourney.Output>
  }

  async listActivationDestinations(input: AnalyticsListActivationDestinations.Input): Promise<AnalyticsListActivationDestinations.Output> {
    return this.callTool('analytics_list_activation_destinations', input) as Promise<AnalyticsListActivationDestinations.Output>
  }

  async listActivationReceipts(input: AnalyticsListActivationReceipts.Input): Promise<AnalyticsListActivationReceipts.Output> {
    return this.callTool('analytics_list_activation_receipts', input) as Promise<AnalyticsListActivationReceipts.Output>
  }

  async listCampaignLinks(input: AnalyticsListCampaignLinks.Input): Promise<AnalyticsListCampaignLinks.Output> {
    return this.callTool('analytics_list_campaign_links', input) as Promise<AnalyticsListCampaignLinks.Output>
  }

  async listConnections(input: AnalyticsListConnections.Input): Promise<AnalyticsListConnections.Output> {
    return this.callTool('analytics_list_connections', input) as Promise<AnalyticsListConnections.Output>
  }

  async listConversionRules(input: AnalyticsListConversionRules.Input): Promise<AnalyticsListConversionRules.Output> {
    return this.callTool('analytics_list_conversion_rules', input) as Promise<AnalyticsListConversionRules.Output>
  }

  async listCrmImports(input: AnalyticsListCrmImports.Input): Promise<AnalyticsListCrmImports.Output> {
    return this.callTool('analytics_list_crm_imports', input) as Promise<AnalyticsListCrmImports.Output>
  }

  async listEventDefinitions(input: AnalyticsListEventDefinitions.Input): Promise<AnalyticsListEventDefinitions.Output> {
    return this.callTool('analytics_list_event_definitions', input) as Promise<AnalyticsListEventDefinitions.Output>
  }

  async listForms(input: AnalyticsListForms.Input): Promise<AnalyticsListForms.Output> {
    return this.callTool('analytics_list_forms', input) as Promise<AnalyticsListForms.Output>
  }

  async listFunnels(input: AnalyticsListFunnels.Input): Promise<AnalyticsListFunnels.Output> {
    return this.callTool('analytics_list_funnels', input) as Promise<AnalyticsListFunnels.Output>
  }

  async listInferenceReview(input: AnalyticsListInferenceReview.Input): Promise<AnalyticsListInferenceReview.Output> {
    return this.callTool('analytics_list_inference_review', input) as Promise<AnalyticsListInferenceReview.Output>
  }

  async listJourneys(input: AnalyticsListJourneys.Input): Promise<AnalyticsListJourneys.Output> {
    return this.callTool('analytics_list_journeys', input) as Promise<AnalyticsListJourneys.Output>
  }

  async listLeadScores(input: AnalyticsListLeadScores.Input): Promise<AnalyticsListLeadScores.Output> {
    return this.callTool('analytics_list_lead_scores', input) as Promise<AnalyticsListLeadScores.Output>
  }

  async listNamespaceSources(input: AnalyticsListNamespaceSources.Input): Promise<AnalyticsListNamespaceSources.Output> {
    return this.callTool('analytics_list_namespace_sources', input) as Promise<AnalyticsListNamespaceSources.Output>
  }

  async listPixels(input: AnalyticsListPixels.Input): Promise<AnalyticsListPixels.Output> {
    return this.callTool('analytics_list_pixels', input) as Promise<AnalyticsListPixels.Output>
  }

  async listPredictionTargets(input: AnalyticsListPredictionTargets.Input): Promise<AnalyticsListPredictionTargets.Output> {
    return this.callTool('analytics_list_prediction_targets', input) as Promise<AnalyticsListPredictionTargets.Output>
  }

  async listSavedViews(input: AnalyticsListSavedViews.Input): Promise<AnalyticsListSavedViews.Output> {
    return this.callTool('analytics_list_saved_views', input) as Promise<AnalyticsListSavedViews.Output>
  }

  async listSessions(input: AnalyticsListSessions.Input): Promise<AnalyticsListSessions.Output> {
    return this.callTool('analytics_list_sessions', input) as Promise<AnalyticsListSessions.Output>
  }

  async listSites(input: AnalyticsListSites.Input = {} as AnalyticsListSites.Input): Promise<AnalyticsListSites.Output> {
    return this.callTool('analytics_list_sites', input) as Promise<AnalyticsListSites.Output>
  }

  async listVisitors(input: AnalyticsListVisitors.Input): Promise<AnalyticsListVisitors.Output> {
    return this.callTool('analytics_list_visitors', input) as Promise<AnalyticsListVisitors.Output>
  }

  async prepareSiteSetup(input: AnalyticsPrepareSiteSetup.Input): Promise<AnalyticsPrepareSiteSetup.Output> {
    return this.callTool('analytics_prepare_site_setup', input) as Promise<AnalyticsPrepareSiteSetup.Output>
  }

  async previewCrmImport(input: AnalyticsPreviewCrmImport.Input): Promise<AnalyticsPreviewCrmImport.Output> {
    return this.callTool('analytics_preview_crm_import', input) as Promise<AnalyticsPreviewCrmImport.Output>
  }

  async recordExternalEvent(input: AnalyticsRecordExternalEvent.Input): Promise<AnalyticsRecordExternalEvent.Output> {
    return this.callTool('analytics_record_external_event', input) as Promise<AnalyticsRecordExternalEvent.Output>
  }

  async retryActivationDelivery(input: AnalyticsRetryActivationDelivery.Input): Promise<AnalyticsRetryActivationDelivery.Output> {
    return this.callTool('analytics_retry_activation_delivery', input) as Promise<AnalyticsRetryActivationDelivery.Output>
  }

  async saveActivationMapping(input: AnalyticsSaveActivationMapping.Input): Promise<AnalyticsSaveActivationMapping.Output> {
    return this.callTool('analytics_save_activation_mapping', input) as Promise<AnalyticsSaveActivationMapping.Output>
  }

  async setActivationAutomation(input: AnalyticsSetActivationAutomation.Input): Promise<AnalyticsSetActivationAutomation.Output> {
    return this.callTool('analytics_set_activation_automation', input) as Promise<AnalyticsSetActivationAutomation.Output>
  }

  async setExperimentState(input: AnalyticsSetExperimentState.Input): Promise<AnalyticsSetExperimentState.Output> {
    return this.callTool('analytics_set_experiment_state', input) as Promise<AnalyticsSetExperimentState.Output>
  }

  async setPostPurchaseSurveyState(input: AnalyticsSetPostPurchaseSurveyState.Input): Promise<AnalyticsSetPostPurchaseSurveyState.Output> {
    return this.callTool('analytics_set_post_purchase_survey_state', input) as Promise<AnalyticsSetPostPurchaseSurveyState.Output>
  }

  async setupSite(input: AnalyticsSetupSite.Input = {} as AnalyticsSetupSite.Input): Promise<AnalyticsSetupSite.Output> {
    return this.callTool('analytics_setup_site', input) as Promise<AnalyticsSetupSite.Output>
  }

  async testActivationDestination(input: AnalyticsTestActivationDestination.Input): Promise<AnalyticsTestActivationDestination.Output> {
    return this.callTool('analytics_test_activation_destination', input) as Promise<AnalyticsTestActivationDestination.Output>
  }

  async testEventDefinition(input: AnalyticsTestEventDefinition.Input): Promise<AnalyticsTestEventDefinition.Output> {
    return this.callTool('analytics_test_event_definition', input) as Promise<AnalyticsTestEventDefinition.Output>
  }

  async testFunnel(input: AnalyticsTestFunnel.Input): Promise<AnalyticsTestFunnel.Output> {
    return this.callTool('analytics_test_funnel', input) as Promise<AnalyticsTestFunnel.Output>
  }

  async updateEventDefinition(input: AnalyticsUpdateEventDefinition.Input): Promise<AnalyticsUpdateEventDefinition.Output> {
    return this.callTool('analytics_update_event_definition', input) as Promise<AnalyticsUpdateEventDefinition.Output>
  }

  async updateOnboardingPreferences(input: AnalyticsUpdateOnboardingPreferences.Input): Promise<AnalyticsUpdateOnboardingPreferences.Output> {
    return this.callTool('analytics_update_onboarding_preferences', input) as Promise<AnalyticsUpdateOnboardingPreferences.Output>
  }

  async validateActivationMapping(input: AnalyticsValidateActivationMapping.Input): Promise<AnalyticsValidateActivationMapping.Output> {
    return this.callTool('analytics_validate_activation_mapping', input) as Promise<AnalyticsValidateActivationMapping.Output>
  }

  async verifyLiveEventDefinition(input: AnalyticsVerifyLiveEventDefinition.Input): Promise<AnalyticsVerifyLiveEventDefinition.Output> {
    return this.callTool('analytics_verify_live_event_definition', input) as Promise<AnalyticsVerifyLiveEventDefinition.Output>
  }

  async verifySiteSetup(input: AnalyticsVerifySiteSetup.Input): Promise<AnalyticsVerifySiteSetup.Output> {
    return this.callTool('analytics_verify_site_setup', input) as Promise<AnalyticsVerifySiteSetup.Output>
  }

  async withdrawConsent(input: AnalyticsWithdrawConsent.Input): Promise<AnalyticsWithdrawConsent.Output> {
    return this.callTool('analytics_withdraw_consent', input) as Promise<AnalyticsWithdrawConsent.Output>
  }
}

export class WebNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async analyzeSiteSimilarity(input: WebAnalyzeSiteSimilarity.Input): Promise<WebAnalyzeSiteSimilarity.Output> {
    return this.callTool('analyze_site_similarity', input) as Promise<WebAnalyzeSiteSimilarity.Output>
  }

  async archiveRead(input: WebArchiveRead.Input = {} as WebArchiveRead.Input): Promise<WebArchiveRead.Output> {
    return this.callTool('archive_read', input) as Promise<WebArchiveRead.Output>
  }

  async auditSite(input: WebAuditSite.Input): Promise<WebAuditSite.Output> {
    return this.callTool('audit_site', input) as Promise<WebAuditSite.Output>
  }

  async checkSiteExport(input: WebCheckSiteExport.Input): Promise<WebCheckSiteExport.Output> {
    return this.callTool('check_site_export', input) as Promise<WebCheckSiteExport.Output>
  }

  async diffPage(input: WebDiffPage.Input): Promise<WebDiffPage.Output> {
    return this.callTool('diff_page', input) as Promise<WebDiffPage.Output>
  }

  async extractSite(input: WebExtractSite.Input): Promise<WebExtractSite.Output> {
    return this.callTool('extract_site', input) as Promise<WebExtractSite.Output>
  }

  async extractUrl(input: WebExtractUrl.Input): Promise<WebExtractUrl.Output> {
    return this.callTool('extract_url', input) as Promise<WebExtractUrl.Output>
  }

  async mapSiteUrls(input: WebMapSiteUrls.Input): Promise<WebMapSiteUrls.Output> {
    return this.callTool('map_site_urls', input) as Promise<WebMapSiteUrls.Output>
  }

  async mapWaybackSnapshots(input: WebMapWaybackSnapshots.Input): Promise<WebMapWaybackSnapshots.Output> {
    return this.callTool('map_wayback_snapshots', input) as Promise<WebMapWaybackSnapshots.Output>
  }

  async siteExportImage(input: WebSiteExportImage.Input): Promise<WebSiteExportImage.Output> {
    return this.callTool('site_export_image', input) as Promise<WebSiteExportImage.Output>
  }

  async siteExportRead(input: WebSiteExportRead.Input): Promise<WebSiteExportRead.Output> {
    return this.callTool('site_export_read', input) as Promise<WebSiteExportRead.Output>
  }
}

export class ArtifactsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async archiveArtifactTemplate(input: ArtifactsArchiveArtifactTemplate.Input): Promise<ArtifactsArchiveArtifactTemplate.Output> {
    return this.callTool('archive_artifact_template', input) as Promise<ArtifactsArchiveArtifactTemplate.Output>
  }

  async describe(input: ArtifactsDescribe.Input): Promise<ArtifactsDescribe.Output> {
    return this.callTool('artifact_describe', input) as Promise<ArtifactsDescribe.Output>
  }

  async download(input: ArtifactsDownload.Input): Promise<ArtifactsDownload.Output> {
    return this.callTool('artifact_download', input) as Promise<ArtifactsDownload.Output>
  }

  async readRetained(input: ArtifactsReadRetained.Input): Promise<ArtifactsReadRetained.Output> {
    return this.callTool('artifact_read', input) as Promise<ArtifactsReadRetained.Output>
  }

  async createArtifactTemplate(input: ArtifactsCreateArtifactTemplate.Input = {} as ArtifactsCreateArtifactTemplate.Input): Promise<ArtifactsCreateArtifactTemplate.Output> {
    return this.callTool('create_artifact_template', input) as Promise<ArtifactsCreateArtifactTemplate.Output>
  }

  async getArtifactTemplate(input: ArtifactsGetArtifactTemplate.Input): Promise<ArtifactsGetArtifactTemplate.Output> {
    return this.callTool('get_artifact_template', input) as Promise<ArtifactsGetArtifactTemplate.Output>
  }

  async getArtifactTemplateExample(input: ArtifactsGetArtifactTemplateExample.Input): Promise<ArtifactsGetArtifactTemplateExample.Output> {
    return this.callTool('get_artifact_template_example', input) as Promise<ArtifactsGetArtifactTemplateExample.Output>
  }

  async listArtifactTemplates(input: ArtifactsListArtifactTemplates.Input = {} as ArtifactsListArtifactTemplates.Input): Promise<ArtifactsListArtifactTemplates.Output> {
    return this.callTool('list_artifact_templates', input) as Promise<ArtifactsListArtifactTemplates.Output>
  }

  async read(input: ArtifactsRead.Input): Promise<ArtifactsRead.Output> {
    return this.callTool('report_artifact_read', input) as Promise<ArtifactsRead.Output>
  }

  async updateArtifactTemplate(input: ArtifactsUpdateArtifactTemplate.Input): Promise<ArtifactsUpdateArtifactTemplate.Output> {
    return this.callTool('update_artifact_template', input) as Promise<ArtifactsUpdateArtifactTemplate.Output>
  }
}

export class BrowserNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async click(input: BrowserClick.Input): Promise<BrowserClick.Output> {
    return this.callTool('browser_click', input) as Promise<BrowserClick.Output>
  }

  async close(input: BrowserClose.Input): Promise<BrowserClose.Output> {
    return this.callTool('browser_close', input) as Promise<BrowserClose.Output>
  }

  async extensionDelete(input: BrowserExtensionDelete.Input): Promise<BrowserExtensionDelete.Output> {
    return this.callTool('browser_extension_delete', input) as Promise<BrowserExtensionDelete.Output>
  }

  async extensionImport(input: BrowserExtensionImport.Input): Promise<BrowserExtensionImport.Output> {
    return this.callTool('browser_extension_import', input) as Promise<BrowserExtensionImport.Output>
  }

  async extensionList(input: BrowserExtensionList.Input = {} as BrowserExtensionList.Input): Promise<BrowserExtensionList.Output> {
    return this.callTool('browser_extension_list', input) as Promise<BrowserExtensionList.Output>
  }

  async goto(input: BrowserGoto.Input): Promise<BrowserGoto.Output> {
    return this.callTool('browser_goto', input) as Promise<BrowserGoto.Output>
  }

  async listReplays(input: BrowserListReplays.Input): Promise<BrowserListReplays.Output> {
    return this.callTool('browser_list_replays', input) as Promise<BrowserListReplays.Output>
  }

  async listSessions(input: BrowserListSessions.Input = {} as BrowserListSessions.Input): Promise<BrowserListSessions.Output> {
    return this.callTool('browser_list_sessions', input) as Promise<BrowserListSessions.Output>
  }

  async locate(input: BrowserLocate.Input): Promise<BrowserLocate.Output> {
    return this.callTool('browser_locate', input) as Promise<BrowserLocate.Output>
  }

  async open(input: BrowserOpen.Input = {} as BrowserOpen.Input): Promise<BrowserOpen.Output> {
    return this.callTool('browser_open', input) as Promise<BrowserOpen.Output>
  }

  async press(input: BrowserPress.Input): Promise<BrowserPress.Output> {
    return this.callTool('browser_press', input) as Promise<BrowserPress.Output>
  }

  async profileConnect(input: BrowserProfileConnect.Input = {} as BrowserProfileConnect.Input): Promise<BrowserProfileConnect.Output> {
    return this.callTool('browser_profile_connect', input) as Promise<BrowserProfileConnect.Output>
  }

  async profileList(input: BrowserProfileList.Input = {} as BrowserProfileList.Input): Promise<BrowserProfileList.Output> {
    return this.callTool('browser_profile_list', input) as Promise<BrowserProfileList.Output>
  }

  async read(input: BrowserRead.Input): Promise<BrowserRead.Output> {
    return this.callTool('browser_read', input) as Promise<BrowserRead.Output>
  }

  async replayAnnotate(input: BrowserReplayAnnotate.Input): Promise<BrowserReplayAnnotate.Output> {
    return this.callTool('browser_replay_annotate', input) as Promise<BrowserReplayAnnotate.Output>
  }

  async replayDownload(input: BrowserReplayDownload.Input): Promise<BrowserReplayDownload.Output> {
    return this.callTool('browser_replay_download', input) as Promise<BrowserReplayDownload.Output>
  }

  async replayMark(input: BrowserReplayMark.Input): Promise<BrowserReplayMark.Output> {
    return this.callTool('browser_replay_mark', input) as Promise<BrowserReplayMark.Output>
  }

  async replayStart(input: BrowserReplayStart.Input): Promise<BrowserReplayStart.Output> {
    return this.callTool('browser_replay_start', input) as Promise<BrowserReplayStart.Output>
  }

  async replayStop(input: BrowserReplayStop.Input): Promise<BrowserReplayStop.Output> {
    return this.callTool('browser_replay_stop', input) as Promise<BrowserReplayStop.Output>
  }

  async screenshot(input: BrowserScreenshot.Input): Promise<BrowserScreenshot.Output> {
    return this.callTool('browser_screenshot', input) as Promise<BrowserScreenshot.Output>
  }

  async scroll(input: BrowserScroll.Input): Promise<BrowserScroll.Output> {
    return this.callTool('browser_scroll', input) as Promise<BrowserScroll.Output>
  }

  async type(input: BrowserType.Input): Promise<BrowserType.Output> {
    return this.callTool('browser_type', input) as Promise<BrowserType.Output>
  }
}

export class SupportNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async bugReporting(input: SupportBugReporting.Input = {} as SupportBugReporting.Input): Promise<SupportBugReporting.Output> {
    return this.callTool('bug_reporting', input) as Promise<SupportBugReporting.Output>
  }
}

export class MemoryNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async bulkDeleteNotes(input: MemoryBulkDeleteNotes.Input = {} as MemoryBulkDeleteNotes.Input): Promise<MemoryBulkDeleteNotes.Output> {
    return this.callTool('bulk-delete-notes', input) as Promise<MemoryBulkDeleteNotes.Output>
  }

  async deleteNote(input: MemoryDeleteNote.Input = {} as MemoryDeleteNote.Input): Promise<MemoryDeleteNote.Output> {
    return this.callTool('delete-note', input) as Promise<MemoryDeleteNote.Output>
  }

  async export(input: MemoryExport.Input = {} as MemoryExport.Input): Promise<MemoryExport.Output> {
    return this.callTool('memory-export', input) as Promise<MemoryExport.Output>
  }

  async get(input: MemoryGet.Input = {} as MemoryGet.Input): Promise<MemoryGet.Output> {
    return this.callTool('memory-get', input) as Promise<MemoryGet.Output>
  }

  async list(input: MemoryList.Input = {} as MemoryList.Input): Promise<MemoryList.Output> {
    return this.callTool('memory-list', input) as Promise<MemoryList.Output>
  }

  async outline(input: MemoryOutline.Input): Promise<MemoryOutline.Output> {
    return this.callTool('memory-outline', input) as Promise<MemoryOutline.Output>
  }

  async put(input: MemoryPut.Input): Promise<MemoryPut.Output> {
    return this.callTool('memory-put', input) as Promise<MemoryPut.Output>
  }

  async search(input: MemorySearch.Input): Promise<MemorySearch.Output> {
    return this.callTool('memory-search', input) as Promise<MemorySearch.Output>
  }

  async suggest(input: MemorySuggest.Input): Promise<MemorySuggest.Output> {
    return this.callTool('memory-suggest', input) as Promise<MemorySuggest.Output>
  }

  async upload(input: MemoryUpload.Input): Promise<MemoryUpload.Output> {
    return this.callTool('memory-upload', input) as Promise<MemoryUpload.Output>
  }
}

export class ConnectionsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async callServiceConnectionAction(input: ConnectionsCallServiceConnectionAction.Input): Promise<ConnectionsCallServiceConnectionAction.Output> {
    return this.callTool('call_service_connection_action', input) as Promise<ConnectionsCallServiceConnectionAction.Output>
  }

  async describeServiceConnectionTool(input: ConnectionsDescribeServiceConnectionTool.Input): Promise<ConnectionsDescribeServiceConnectionTool.Output> {
    return this.callTool('describe_service_connection_tool', input) as Promise<ConnectionsDescribeServiceConnectionTool.Output>
  }

  async exportConnectedServiceData(input: ConnectionsExportConnectedServiceData.Input): Promise<ConnectionsExportConnectedServiceData.Output> {
    return this.callTool('export_connected_service_data', input) as Promise<ConnectionsExportConnectedServiceData.Output>
  }

  async exportSearchConsoleTableData(input: ConnectionsExportSearchConsoleTableData.Input): Promise<ConnectionsExportSearchConsoleTableData.Output> {
    return this.callTool('export_search_console_table_data', input) as Promise<ConnectionsExportSearchConsoleTableData.Output>
  }

  async gmailBulkDeleteMessages(input: ConnectionsGmailBulkDeleteMessages.Input): Promise<ConnectionsGmailBulkDeleteMessages.Output> {
    return this.callTool('gmail_bulk_delete_messages', input) as Promise<ConnectionsGmailBulkDeleteMessages.Output>
  }

  async gmailBulkManageMessages(input: ConnectionsGmailBulkManageMessages.Input): Promise<ConnectionsGmailBulkManageMessages.Output> {
    return this.callTool('gmail_bulk_manage_messages', input) as Promise<ConnectionsGmailBulkManageMessages.Output>
  }

  async gmailCreateReplyDraft(input: ConnectionsGmailCreateReplyDraft.Input): Promise<ConnectionsGmailCreateReplyDraft.Output> {
    return this.callTool('gmail_create_reply_draft', input) as Promise<ConnectionsGmailCreateReplyDraft.Output>
  }

  async gmailExportSelection(input: ConnectionsGmailExportSelection.Input): Promise<ConnectionsGmailExportSelection.Output> {
    return this.callTool('gmail_export_selection', input) as Promise<ConnectionsGmailExportSelection.Output>
  }

  async gmailGetAttachment(input: ConnectionsGmailGetAttachment.Input): Promise<ConnectionsGmailGetAttachment.Output> {
    return this.callTool('gmail_get_attachment', input) as Promise<ConnectionsGmailGetAttachment.Output>
  }

  async gmailGetMessage(input: ConnectionsGmailGetMessage.Input): Promise<ConnectionsGmailGetMessage.Output> {
    return this.callTool('gmail_get_message', input) as Promise<ConnectionsGmailGetMessage.Output>
  }

  async gmailGetThread(input: ConnectionsGmailGetThread.Input): Promise<ConnectionsGmailGetThread.Output> {
    return this.callTool('gmail_get_thread', input) as Promise<ConnectionsGmailGetThread.Output>
  }

  async gmailImportStatus(input: ConnectionsGmailImportStatus.Input): Promise<ConnectionsGmailImportStatus.Output> {
    return this.callTool('gmail_import_status', input) as Promise<ConnectionsGmailImportStatus.Output>
  }

  async gmailImportToMemory(input: ConnectionsGmailImportToMemory.Input): Promise<ConnectionsGmailImportToMemory.Output> {
    return this.callTool('gmail_import_to_memory', input) as Promise<ConnectionsGmailImportToMemory.Output>
  }

  async gmailPrepareMemoryImport(input: ConnectionsGmailPrepareMemoryImport.Input): Promise<ConnectionsGmailPrepareMemoryImport.Output> {
    return this.callTool('gmail_prepare_memory_import', input) as Promise<ConnectionsGmailPrepareMemoryImport.Output>
  }

  async gmailPrepareSelection(input: ConnectionsGmailPrepareSelection.Input): Promise<ConnectionsGmailPrepareSelection.Output> {
    return this.callTool('gmail_prepare_selection', input) as Promise<ConnectionsGmailPrepareSelection.Output>
  }

  async gmailSearchContacts(input: ConnectionsGmailSearchContacts.Input): Promise<ConnectionsGmailSearchContacts.Output> {
    return this.callTool('gmail_search_contacts', input) as Promise<ConnectionsGmailSearchContacts.Output>
  }

  async gmailSearchMessages(input: ConnectionsGmailSearchMessages.Input): Promise<ConnectionsGmailSearchMessages.Output> {
    return this.callTool('gmail_search_messages', input) as Promise<ConnectionsGmailSearchMessages.Output>
  }

  async gmailSendMessage(input: ConnectionsGmailSendMessage.Input): Promise<ConnectionsGmailSendMessage.Output> {
    return this.callTool('gmail_send_message', input) as Promise<ConnectionsGmailSendMessage.Output>
  }

  async googleCalendarCreateEvent(input: ConnectionsGoogleCalendarCreateEvent.Input): Promise<ConnectionsGoogleCalendarCreateEvent.Output> {
    return this.callTool('google_calendar_create_event', input) as Promise<ConnectionsGoogleCalendarCreateEvent.Output>
  }

  async importServiceConnectionToMemory(input: ConnectionsImportServiceConnectionToMemory.Input): Promise<ConnectionsImportServiceConnectionToMemory.Output> {
    return this.callTool('import_service_connection_to_memory', input) as Promise<ConnectionsImportServiceConnectionToMemory.Output>
  }

  async listServiceConnections(input: ConnectionsListServiceConnections.Input = {} as ConnectionsListServiceConnections.Input): Promise<ConnectionsListServiceConnections.Output> {
    return this.callTool('list_service_connections', input) as Promise<ConnectionsListServiceConnections.Output>
  }

  async metaAdCreativeMedia(input: ConnectionsMetaAdCreativeMedia.Input): Promise<ConnectionsMetaAdCreativeMedia.Output> {
    return this.callTool('meta_ad_creative_media', input) as Promise<ConnectionsMetaAdCreativeMedia.Output>
  }

  async readServiceConnection(input: ConnectionsReadServiceConnection.Input): Promise<ConnectionsReadServiceConnection.Output> {
    return this.callTool('read_service_connection', input) as Promise<ConnectionsReadServiceConnection.Output>
  }

  async renewConnectedDataDownload(input: ConnectionsRenewConnectedDataDownload.Input): Promise<ConnectionsRenewConnectedDataDownload.Output> {
    return this.callTool('renew_connected_data_download', input) as Promise<ConnectionsRenewConnectedDataDownload.Output>
  }

  async slackSendMessage(input: ConnectionsSlackSendMessage.Input): Promise<ConnectionsSlackSendMessage.Output> {
    return this.callTool('slack_send_message', input) as Promise<ConnectionsSlackSendMessage.Output>
  }

  async testServiceConnection(input: ConnectionsTestServiceConnection.Input): Promise<ConnectionsTestServiceConnection.Output> {
    return this.callTool('test_service_connection', input) as Promise<ConnectionsTestServiceConnection.Output>
  }

  async zoomCreateMeeting(input: ConnectionsZoomCreateMeeting.Input): Promise<ConnectionsZoomCreateMeeting.Output> {
    return this.callTool('zoom_create_meeting', input) as Promise<ConnectionsZoomCreateMeeting.Output>
  }
}

export class SerpIntelligenceNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async pageSnapshots(input: SerpIntelligencePageSnapshots.Input = {} as SerpIntelligencePageSnapshots.Input): Promise<SerpIntelligencePageSnapshots.Output> {
    return this.callTool('capture_serp_page_snapshots', input) as Promise<SerpIntelligencePageSnapshots.Output>
  }

  async snapshot(input: SerpIntelligenceSnapshot.Input): Promise<SerpIntelligenceSnapshot.Output> {
    return this.callTool('capture_serp_snapshot', input) as Promise<SerpIntelligenceSnapshot.Output>
  }
}

export class CommonsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async claimPublication(input: CommonsClaimPublication.Input): Promise<CommonsClaimPublication.Output> {
    return this.callTool('commons_claim_publication', input) as Promise<CommonsClaimPublication.Output>
  }

  async deleteEditorialArticle(input: CommonsDeleteEditorialArticle.Input): Promise<CommonsDeleteEditorialArticle.Output> {
    return this.callTool('commons_delete_editorial_article', input) as Promise<CommonsDeleteEditorialArticle.Output>
  }

  async deletePublication(input: CommonsDeletePublication.Input): Promise<CommonsDeletePublication.Output> {
    return this.callTool('commons_delete_publication', input) as Promise<CommonsDeletePublication.Output>
  }

  async getEntity(input: CommonsGetEntity.Input): Promise<CommonsGetEntity.Output> {
    return this.callTool('commons_get_entity', input) as Promise<CommonsGetEntity.Output>
  }

  async getEntityLedger(input: CommonsGetEntityLedger.Input): Promise<CommonsGetEntityLedger.Output> {
    return this.callTool('commons_get_entity_ledger', input) as Promise<CommonsGetEntityLedger.Output>
  }

  async getEntityLinkset(input: CommonsGetEntityLinkset.Input): Promise<CommonsGetEntityLinkset.Output> {
    return this.callTool('commons_get_entity_linkset', input) as Promise<CommonsGetEntityLinkset.Output>
  }

  async getProposal(input: CommonsGetProposal.Input): Promise<CommonsGetProposal.Output> {
    return this.callTool('commons_get_proposal', input) as Promise<CommonsGetProposal.Output>
  }

  async getPublication(input: CommonsGetPublication.Input = {} as CommonsGetPublication.Input): Promise<CommonsGetPublication.Output> {
    return this.callTool('commons_get_publication', input) as Promise<CommonsGetPublication.Output>
  }

  async hostImage(input: CommonsHostImage.Input = {} as CommonsHostImage.Input): Promise<CommonsHostImage.Output> {
    return this.callTool('commons_host_image', input) as Promise<CommonsHostImage.Output>
  }

  async listFilters(input: CommonsListFilters.Input = {} as CommonsListFilters.Input): Promise<CommonsListFilters.Output> {
    return this.callTool('commons_list_filters', input) as Promise<CommonsListFilters.Output>
  }

  async listNeedsLinks(input: CommonsListNeedsLinks.Input = {} as CommonsListNeedsLinks.Input): Promise<CommonsListNeedsLinks.Output> {
    return this.callTool('commons_list_needs_links', input) as Promise<CommonsListNeedsLinks.Output>
  }

  async listPublications(input: CommonsListPublications.Input = {} as CommonsListPublications.Input): Promise<CommonsListPublications.Output> {
    return this.callTool('commons_list_publications', input) as Promise<CommonsListPublications.Output>
  }

  async prepareEntity(input: CommonsPrepareEntity.Input): Promise<CommonsPrepareEntity.Output> {
    return this.callTool('commons_prepare_entity', input) as Promise<CommonsPrepareEntity.Output>
  }

  async preparePublication(input: CommonsPreparePublication.Input): Promise<CommonsPreparePublication.Output> {
    return this.callTool('commons_prepare_publication', input) as Promise<CommonsPreparePublication.Output>
  }

  async publishEditorial(input: CommonsPublishEditorial.Input): Promise<CommonsPublishEditorial.Output> {
    return this.callTool('commons_publish_editorial', input) as Promise<CommonsPublishEditorial.Output>
  }

  async saveFilter(input: CommonsSaveFilter.Input): Promise<CommonsSaveFilter.Output> {
    return this.callTool('commons_save_filter', input) as Promise<CommonsSaveFilter.Output>
  }

  async searchEntities(input: CommonsSearchEntities.Input = {} as CommonsSearchEntities.Input): Promise<CommonsSearchEntities.Output> {
    return this.callTool('commons_search_entities', input) as Promise<CommonsSearchEntities.Output>
  }

  async submitEntity(input: CommonsSubmitEntity.Input): Promise<CommonsSubmitEntity.Output> {
    return this.callTool('commons_submit_entity', input) as Promise<CommonsSubmitEntity.Output>
  }

  async updateEditorialArticle(input: CommonsUpdateEditorialArticle.Input): Promise<CommonsUpdateEditorialArticle.Output> {
    return this.callTool('commons_update_editorial_article', input) as Promise<CommonsUpdateEditorialArticle.Output>
  }

  async validateEntity(input: CommonsValidateEntity.Input = {} as CommonsValidateEntity.Input): Promise<CommonsValidateEntity.Output> {
    return this.callTool('commons_validate_entity', input) as Promise<CommonsValidateEntity.Output>
  }

  async validatePublication(input: CommonsValidatePublication.Input): Promise<CommonsValidatePublication.Output> {
    return this.callTool('commons_validate_publication', input) as Promise<CommonsValidatePublication.Output>
  }
}

export class StorageNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async costUsage(input: StorageCostUsage.Input = {} as StorageCostUsage.Input): Promise<StorageCostUsage.Output> {
    return this.callTool('cost-usage', input) as Promise<StorageCostUsage.Output>
  }

  async usage(input: StorageUsage.Input = {} as StorageUsage.Input): Promise<StorageUsage.Output> {
    return this.callTool('storage-usage', input) as Promise<StorageUsage.Output>
  }
}

export class EditorialNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async createReadingRoom(input: EditorialCreateReadingRoom.Input): Promise<EditorialCreateReadingRoom.Output> {
    return this.callTool('create_editorial_reading_room', input) as Promise<EditorialCreateReadingRoom.Output>
  }

  async readingRoomGuide(input: EditorialReadingRoomGuide.Input = {} as EditorialReadingRoomGuide.Input): Promise<EditorialReadingRoomGuide.Output> {
    return this.callTool('editorial_reading_room_guide', input) as Promise<EditorialReadingRoomGuide.Output>
  }

  async renewReadingRoomDownload(input: EditorialRenewReadingRoomDownload.Input): Promise<EditorialRenewReadingRoomDownload.Output> {
    return this.callTool('renew_editorial_reading_room_download', input) as Promise<EditorialRenewReadingRoomDownload.Output>
  }
}

export class ChannelsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async createChannel(input: ChannelsCreateChannel.Input): Promise<ChannelsCreateChannel.Output> {
    return this.callTool('create-channel', input) as Promise<ChannelsCreateChannel.Output>
  }

  async getMessageNote(input: ChannelsGetMessageNote.Input): Promise<ChannelsGetMessageNote.Output> {
    return this.callTool('get-message-note', input) as Promise<ChannelsGetMessageNote.Output>
  }

  async listChannelMembers(input: ChannelsListChannelMembers.Input): Promise<ChannelsListChannelMembers.Output> {
    return this.callTool('list-channel-members', input) as Promise<ChannelsListChannelMembers.Output>
  }

  async listChannelMessages(input: ChannelsListChannelMessages.Input): Promise<ChannelsListChannelMessages.Output> {
    return this.callTool('list-channel-messages', input) as Promise<ChannelsListChannelMessages.Output>
  }

  async myMentions(input: ChannelsMyMentions.Input = {} as ChannelsMyMentions.Input): Promise<ChannelsMyMentions.Output> {
    return this.callTool('my-mentions', input) as Promise<ChannelsMyMentions.Output>
  }

  async pollChannel(input: ChannelsPollChannel.Input): Promise<ChannelsPollChannel.Output> {
    return this.callTool('poll-channel', input) as Promise<ChannelsPollChannel.Output>
  }

  async postMessage(input: ChannelsPostMessage.Input): Promise<ChannelsPostMessage.Output> {
    return this.callTool('post-message', input) as Promise<ChannelsPostMessage.Output>
  }

  async reactMessage(input: ChannelsReactMessage.Input): Promise<ChannelsReactMessage.Output> {
    return this.callTool('react-message', input) as Promise<ChannelsReactMessage.Output>
  }

  async removeChannelMember(input: ChannelsRemoveChannelMember.Input): Promise<ChannelsRemoveChannelMember.Output> {
    return this.callTool('remove-channel-member', input) as Promise<ChannelsRemoveChannelMember.Output>
  }

  async replyMessage(input: ChannelsReplyMessage.Input): Promise<ChannelsReplyMessage.Output> {
    return this.callTool('reply-message', input) as Promise<ChannelsReplyMessage.Output>
  }
}

export class WebhooksNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async createWebhook(input: WebhooksCreateWebhook.Input = {} as WebhooksCreateWebhook.Input): Promise<WebhooksCreateWebhook.Output> {
    return this.callTool('create-webhook', input) as Promise<WebhooksCreateWebhook.Output>
  }

  async listWebhooks(input: WebhooksListWebhooks.Input = {} as WebhooksListWebhooks.Input): Promise<WebhooksListWebhooks.Output> {
    return this.callTool('list-webhooks', input) as Promise<WebhooksListWebhooks.Output>
  }

  async revokeWebhook(input: WebhooksRevokeWebhook.Input): Promise<WebhooksRevokeWebhook.Output> {
    return this.callTool('revoke-webhook', input) as Promise<WebhooksRevokeWebhook.Output>
  }
}

export class BillingNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async creditsInfo(input: BillingCreditsInfo.Input = {} as BillingCreditsInfo.Input): Promise<BillingCreditsInfo.Output> {
    return this.callTool('credits_info', input) as Promise<BillingCreditsInfo.Output>
  }
}

export class CrmNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async activityAppend(input: CrmActivityAppend.Input): Promise<CrmActivityAppend.Output> {
    return this.callTool('crm-activity-append', input) as Promise<CrmActivityAppend.Output>
  }

  async counterpartApply(input: CrmCounterpartApply.Input): Promise<CrmCounterpartApply.Output> {
    return this.callTool('crm-counterpart-apply', input) as Promise<CrmCounterpartApply.Output>
  }

  async counterpartPreview(input: CrmCounterpartPreview.Input): Promise<CrmCounterpartPreview.Output> {
    return this.callTool('crm-counterpart-preview', input) as Promise<CrmCounterpartPreview.Output>
  }

  async dealTransition(input: CrmDealTransition.Input): Promise<CrmDealTransition.Output> {
    return this.callTool('crm-deal-transition', input) as Promise<CrmDealTransition.Output>
  }

  async dealUpsert(input: CrmDealUpsert.Input): Promise<CrmDealUpsert.Output> {
    return this.callTool('crm-deal-upsert', input) as Promise<CrmDealUpsert.Output>
  }

  async duplicateSearch(input: CrmDuplicateSearch.Input): Promise<CrmDuplicateSearch.Output> {
    return this.callTool('crm-duplicate-search', input) as Promise<CrmDuplicateSearch.Output>
  }

  async formCreate(input: CrmFormCreate.Input): Promise<CrmFormCreate.Output> {
    return this.callTool('crm-form-create', input) as Promise<CrmFormCreate.Output>
  }

  async formPreview(input: CrmFormPreview.Input): Promise<CrmFormPreview.Output> {
    return this.callTool('crm-form-preview', input) as Promise<CrmFormPreview.Output>
  }

  async formRevoke(input: CrmFormRevoke.Input = {} as CrmFormRevoke.Input): Promise<CrmFormRevoke.Output> {
    return this.callTool('crm-form-revoke', input) as Promise<CrmFormRevoke.Output>
  }

  async formStatus(input: CrmFormStatus.Input = {} as CrmFormStatus.Input): Promise<CrmFormStatus.Output> {
    return this.callTool('crm-form-status', input) as Promise<CrmFormStatus.Output>
  }

  async importApply(input: CrmImportApply.Input): Promise<CrmImportApply.Output> {
    return this.callTool('crm-import-apply', input) as Promise<CrmImportApply.Output>
  }

  async importPreview(input: CrmImportPreview.Input): Promise<CrmImportPreview.Output> {
    return this.callTool('crm-import-preview', input) as Promise<CrmImportPreview.Output>
  }

  async mergeApply(input: CrmMergeApply.Input): Promise<CrmMergeApply.Output> {
    return this.callTool('crm-merge-apply', input) as Promise<CrmMergeApply.Output>
  }

  async mergePreview(input: CrmMergePreview.Input): Promise<CrmMergePreview.Output> {
    return this.callTool('crm-merge-preview', input) as Promise<CrmMergePreview.Output>
  }

  async organizationGet(input: CrmOrganizationGet.Input): Promise<CrmOrganizationGet.Output> {
    return this.callTool('crm-organization-get', input) as Promise<CrmOrganizationGet.Output>
  }

  async organizationSearch(input: CrmOrganizationSearch.Input = {} as CrmOrganizationSearch.Input): Promise<CrmOrganizationSearch.Output> {
    return this.callTool('crm-organization-search', input) as Promise<CrmOrganizationSearch.Output>
  }

  async organizationUpsert(input: CrmOrganizationUpsert.Input): Promise<CrmOrganizationUpsert.Output> {
    return this.callTool('crm-organization-upsert', input) as Promise<CrmOrganizationUpsert.Output>
  }

  async personGet(input: CrmPersonGet.Input): Promise<CrmPersonGet.Output> {
    return this.callTool('crm-person-get', input) as Promise<CrmPersonGet.Output>
  }

  async personSearch(input: CrmPersonSearch.Input = {} as CrmPersonSearch.Input): Promise<CrmPersonSearch.Output> {
    return this.callTool('crm-person-search', input) as Promise<CrmPersonSearch.Output>
  }

  async personUpsert(input: CrmPersonUpsert.Input): Promise<CrmPersonUpsert.Output> {
    return this.callTool('crm-person-upsert', input) as Promise<CrmPersonUpsert.Output>
  }

  async pipelineList(input: CrmPipelineList.Input = {} as CrmPipelineList.Input): Promise<CrmPipelineList.Output> {
    return this.callTool('crm-pipeline-list', input) as Promise<CrmPipelineList.Output>
  }

  async pipelineUpsert(input: CrmPipelineUpsert.Input): Promise<CrmPipelineUpsert.Output> {
    return this.callTool('crm-pipeline-upsert', input) as Promise<CrmPipelineUpsert.Output>
  }

  async qualityList(input: CrmQualityList.Input = {} as CrmQualityList.Input): Promise<CrmQualityList.Output> {
    return this.callTool('crm-quality-list', input) as Promise<CrmQualityList.Output>
  }

  async taskUpsert(input: CrmTaskUpsert.Input): Promise<CrmTaskUpsert.Output> {
    return this.callTool('crm-task-upsert', input) as Promise<CrmTaskUpsert.Output>
  }

  async workSearch(input: CrmWorkSearch.Input): Promise<CrmWorkSearch.Output> {
    return this.callTool('crm-work-search', input) as Promise<CrmWorkSearch.Output>
  }
}

export class DirectoryNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async run(input: DirectoryRun.Input): Promise<DirectoryRun.Output> {
    return this.callTool('directory_workflow', input) as Promise<DirectoryRun.Output>
  }

  async workflowStatus(input: DirectoryWorkflowStatus.Input): Promise<DirectoryWorkflowStatus.Output> {
    return this.callTool('directory_workflow_status', input) as Promise<DirectoryWorkflowStatus.Output>
  }

  async getLocalSourcebookContract(input: DirectoryGetLocalSourcebookContract.Input = {} as DirectoryGetLocalSourcebookContract.Input): Promise<DirectoryGetLocalSourcebookContract.Output> {
    return this.callTool('get-local-sourcebook-contract', input) as Promise<DirectoryGetLocalSourcebookContract.Output>
  }

  async listLocalSourcebookTags(input: DirectoryListLocalSourcebookTags.Input = {} as DirectoryListLocalSourcebookTags.Input): Promise<DirectoryListLocalSourcebookTags.Output> {
    return this.callTool('list-local-sourcebook-tags', input) as Promise<DirectoryListLocalSourcebookTags.Output>
  }

  async localSourcebookRefresh(input: DirectoryLocalSourcebookRefresh.Input): Promise<DirectoryLocalSourcebookRefresh.Output> {
    return this.callTool('local_sourcebook_refresh', input) as Promise<DirectoryLocalSourcebookRefresh.Output>
  }

  async localSourcebookSubmissionStatus(input: DirectoryLocalSourcebookSubmissionStatus.Input): Promise<DirectoryLocalSourcebookSubmissionStatus.Output> {
    return this.callTool('local_sourcebook_submission_status', input) as Promise<DirectoryLocalSourcebookSubmissionStatus.Output>
  }

  async localSourcebookCapture(input: DirectoryLocalSourcebookCapture.Input): Promise<DirectoryLocalSourcebookCapture.Output> {
    return this.callTool('local-sourcebook-capture', input) as Promise<DirectoryLocalSourcebookCapture.Output>
  }

  async locationMarkets(input: DirectoryLocationMarkets.Input = {} as DirectoryLocationMarkets.Input): Promise<DirectoryLocationMarkets.Output> {
    return this.callTool('location_markets', input) as Promise<DirectoryLocationMarkets.Output>
  }

  async prepareLocalSourcebookWrite(input: DirectoryPrepareLocalSourcebookWrite.Input): Promise<DirectoryPrepareLocalSourcebookWrite.Output> {
    return this.callTool('prepare-local-sourcebook-write', input) as Promise<DirectoryPrepareLocalSourcebookWrite.Output>
  }

  async resolveLocalSourcebookTags(input: DirectoryResolveLocalSourcebookTags.Input): Promise<DirectoryResolveLocalSourcebookTags.Output> {
    return this.callTool('resolve-local-sourcebook-tags', input) as Promise<DirectoryResolveLocalSourcebookTags.Output>
  }

  async validateLocalSourcebookWrite(input: DirectoryValidateLocalSourcebookWrite.Input): Promise<DirectoryValidateLocalSourcebookWrite.Output> {
    return this.callTool('validate-local-sourcebook-write', input) as Promise<DirectoryValidateLocalSourcebookWrite.Output>
  }
}

export class FacebookNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async adSearch(input: FacebookAdSearch.Input): Promise<FacebookAdSearch.Output> {
    return this.callTool('facebook_ad_search', input) as Promise<FacebookAdSearch.Output>
  }

  async adTranscribe(input: FacebookAdTranscribe.Input): Promise<FacebookAdTranscribe.Output> {
    return this.callTool('facebook_ad_transcribe', input) as Promise<FacebookAdTranscribe.Output>
  }

  async pageIntel(input: FacebookPageIntel.Input = {} as FacebookPageIntel.Input): Promise<FacebookPageIntel.Output> {
    return this.callTool('facebook_page_intel', input) as Promise<FacebookPageIntel.Output>
  }

  async reelsInventory(input: FacebookReelsInventory.Input): Promise<FacebookReelsInventory.Output> {
    return this.callTool('facebook_reels_inventory', input) as Promise<FacebookReelsInventory.Output>
  }

  async videoTranscribe(input: FacebookVideoTranscribe.Input): Promise<FacebookVideoTranscribe.Output> {
    return this.callTool('facebook_video_transcribe', input) as Promise<FacebookVideoTranscribe.Output>
  }
}

export class FactsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async history(input: FactsHistory.Input): Promise<FactsHistory.Output> {
    return this.callTool('fact-history', input) as Promise<FactsHistory.Output>
  }

  async recordFact(input: FactsRecordFact.Input): Promise<FactsRecordFact.Output> {
    return this.callTool('record-fact', input) as Promise<FactsRecordFact.Output>
  }
}

export class ReviewsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async g2Reviews(input: ReviewsG2Reviews.Input): Promise<ReviewsG2Reviews.Output> {
    return this.callTool('g2_reviews', input) as Promise<ReviewsG2Reviews.Output>
  }

  async trustpilotReviews(input: ReviewsTrustpilotReviews.Input): Promise<ReviewsTrustpilotReviews.Output> {
    return this.callTool('trustpilot_reviews', input) as Promise<ReviewsTrustpilotReviews.Output>
  }
}

export class GoogleAdsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async pageIntel(input: GoogleAdsPageIntel.Input = {} as GoogleAdsPageIntel.Input): Promise<GoogleAdsPageIntel.Output> {
    return this.callTool('google_ads_page_intel', input) as Promise<GoogleAdsPageIntel.Output>
  }

  async search(input: GoogleAdsSearch.Input): Promise<GoogleAdsSearch.Output> {
    return this.callTool('google_ads_search', input) as Promise<GoogleAdsSearch.Output>
  }

  async transcribe(input: GoogleAdsTranscribe.Input): Promise<GoogleAdsTranscribe.Output> {
    return this.callTool('google_ads_transcribe', input) as Promise<GoogleAdsTranscribe.Output>
  }
}

export class SearchNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async harvestPaa(input: SearchHarvestPaa.Input): Promise<SearchHarvestPaa.Output> {
    return this.callTool('harvest_paa', input) as Promise<SearchHarvestPaa.Output>
  }

  async newsSearch(input: SearchNewsSearch.Input): Promise<SearchNewsSearch.Output> {
    return this.callTool('news_search', input) as Promise<SearchNewsSearch.Output>
  }

  async searchSerp(input: SearchSearchSerp.Input): Promise<SearchSearchSerp.Output> {
    return this.callTool('search_serp', input) as Promise<SearchSearchSerp.Output>
  }

  async serpIdentityCreate(input: SearchSerpIdentityCreate.Input): Promise<SearchSerpIdentityCreate.Output> {
    return this.callTool('serp_identity_create', input) as Promise<SearchSerpIdentityCreate.Output>
  }

  async serpIdentityDelete(input: SearchSerpIdentityDelete.Input): Promise<SearchSerpIdentityDelete.Output> {
    return this.callTool('serp_identity_delete', input) as Promise<SearchSerpIdentityDelete.Output>
  }

  async serpIdentityList(input: SearchSerpIdentityList.Input = {} as SearchSerpIdentityList.Input): Promise<SearchSerpIdentityList.Output> {
    return this.callTool('serp_identity_list', input) as Promise<SearchSerpIdentityList.Output>
  }
}

export class ImagesNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async assetDelete(input: ImagesAssetDelete.Input): Promise<ImagesAssetDelete.Output> {
    return this.callTool('image_asset_delete', input) as Promise<ImagesAssetDelete.Output>
  }

  async assetGet(input: ImagesAssetGet.Input): Promise<ImagesAssetGet.Output> {
    return this.callTool('image_asset_get', input) as Promise<ImagesAssetGet.Output>
  }

  async assetList(input: ImagesAssetList.Input = {} as ImagesAssetList.Input): Promise<ImagesAssetList.Output> {
    return this.callTool('image_asset_list', input) as Promise<ImagesAssetList.Output>
  }

  async assetMove(input: ImagesAssetMove.Input): Promise<ImagesAssetMove.Output> {
    return this.callTool('image_asset_move', input) as Promise<ImagesAssetMove.Output>
  }

  async assetSave(input: ImagesAssetSave.Input): Promise<ImagesAssetSave.Output> {
    return this.callTool('image_asset_save', input) as Promise<ImagesAssetSave.Output>
  }

  async assetSearch(input: ImagesAssetSearch.Input = {} as ImagesAssetSearch.Input): Promise<ImagesAssetSearch.Output> {
    return this.callTool('image_asset_search', input) as Promise<ImagesAssetSearch.Output>
  }

  async folderCreate(input: ImagesFolderCreate.Input): Promise<ImagesFolderCreate.Output> {
    return this.callTool('image_folder_create', input) as Promise<ImagesFolderCreate.Output>
  }

  async folderList(input: ImagesFolderList.Input): Promise<ImagesFolderList.Output> {
    return this.callTool('image_folder_list', input) as Promise<ImagesFolderList.Output>
  }

  async projectCreate(input: ImagesProjectCreate.Input): Promise<ImagesProjectCreate.Output> {
    return this.callTool('image_project_create', input) as Promise<ImagesProjectCreate.Output>
  }

  async projectList(input: ImagesProjectList.Input = {} as ImagesProjectList.Input): Promise<ImagesProjectList.Output> {
    return this.callTool('image_project_list', input) as Promise<ImagesProjectList.Output>
  }
}

export class InstagramNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async accountAbout(input: InstagramAccountAbout.Input): Promise<InstagramAccountAbout.Output> {
    return this.callTool('instagram_account_about', input) as Promise<InstagramAccountAbout.Output>
  }

  async audioReels(input: InstagramAudioReels.Input): Promise<InstagramAudioReels.Output> {
    return this.callTool('instagram_audio_reels', input) as Promise<InstagramAudioReels.Output>
  }

  async basicProfile(input: InstagramBasicProfile.Input): Promise<InstagramBasicProfile.Output> {
    return this.callTool('instagram_basic_profile', input) as Promise<InstagramBasicProfile.Output>
  }

  async commentLikers(input: InstagramCommentLikers.Input): Promise<InstagramCommentLikers.Output> {
    return this.callTool('instagram_comment_likers', input) as Promise<InstagramCommentLikers.Output>
  }

  async commentReplies(input: InstagramCommentReplies.Input): Promise<InstagramCommentReplies.Output> {
    return this.callTool('instagram_comment_replies', input) as Promise<InstagramCommentReplies.Output>
  }

  async embed(input: InstagramEmbed.Input): Promise<InstagramEmbed.Output> {
    return this.callTool('instagram_embed', input) as Promise<InstagramEmbed.Output>
  }

  async followers(input: InstagramFollowers.Input): Promise<InstagramFollowers.Output> {
    return this.callTool('instagram_followers', input) as Promise<InstagramFollowers.Output>
  }

  async following(input: InstagramFollowing.Input): Promise<InstagramFollowing.Output> {
    return this.callTool('instagram_following', input) as Promise<InstagramFollowing.Output>
  }

  async hashtagAnalytics(input: InstagramHashtagAnalytics.Input): Promise<InstagramHashtagAnalytics.Output> {
    return this.callTool('instagram_hashtag_analytics', input) as Promise<InstagramHashtagAnalytics.Output>
  }

  async hashtagRecentPosts(input: InstagramHashtagRecentPosts.Input): Promise<InstagramHashtagRecentPosts.Output> {
    return this.callTool('instagram_hashtag_recent_posts', input) as Promise<InstagramHashtagRecentPosts.Output>
  }

  async hashtagTopPosts(input: InstagramHashtagTopPosts.Input): Promise<InstagramHashtagTopPosts.Output> {
    return this.callTool('instagram_hashtag_top_posts', input) as Promise<InstagramHashtagTopPosts.Output>
  }

  async highlightDetail(input: InstagramHighlightDetail.Input): Promise<InstagramHighlightDetail.Output> {
    return this.callTool('instagram_highlight_detail', input) as Promise<InstagramHighlightDetail.Output>
  }

  async locationDetails(input: InstagramLocationDetails.Input): Promise<InstagramLocationDetails.Output> {
    return this.callTool('instagram_location_details', input) as Promise<InstagramLocationDetails.Output>
  }

  async locationPosts(input: InstagramLocationPosts.Input): Promise<InstagramLocationPosts.Output> {
    return this.callTool('instagram_location_posts', input) as Promise<InstagramLocationPosts.Output>
  }

  async mediaDownload(input: InstagramMediaDownload.Input): Promise<InstagramMediaDownload.Output> {
    return this.callTool('instagram_media_download', input) as Promise<InstagramMediaDownload.Output>
  }

  async mediaTranscript(input: InstagramMediaTranscript.Input): Promise<InstagramMediaTranscript.Output> {
    return this.callTool('instagram_media_transcript', input) as Promise<InstagramMediaTranscript.Output>
  }

  async post(input: InstagramPost.Input): Promise<InstagramPost.Output> {
    return this.callTool('instagram_post', input) as Promise<InstagramPost.Output>
  }

  async postComments(input: InstagramPostComments.Input): Promise<InstagramPostComments.Output> {
    return this.callTool('instagram_post_comments', input) as Promise<InstagramPostComments.Output>
  }

  async postLikers(input: InstagramPostLikers.Input): Promise<InstagramPostLikers.Output> {
    return this.callTool('instagram_post_likers', input) as Promise<InstagramPostLikers.Output>
  }

  async profileContact(input: InstagramProfileContact.Input): Promise<InstagramProfileContact.Output> {
    return this.callTool('instagram_profile_contact', input) as Promise<InstagramProfileContact.Output>
  }

  async profileContent(input: InstagramProfileContent.Input = {} as InstagramProfileContent.Input): Promise<InstagramProfileContent.Output> {
    return this.callTool('instagram_profile_content', input) as Promise<InstagramProfileContent.Output>
  }

  async profileDetails(input: InstagramProfileDetails.Input): Promise<InstagramProfileDetails.Output> {
    return this.callTool('instagram_profile_details', input) as Promise<InstagramProfileDetails.Output>
  }

  async reelTranscript(input: InstagramReelTranscript.Input): Promise<InstagramReelTranscript.Output> {
    return this.callTool('instagram_reel_transcript', input) as Promise<InstagramReelTranscript.Output>
  }

  async reelsSearch(input: InstagramReelsSearch.Input): Promise<InstagramReelsSearch.Output> {
    return this.callTool('instagram_reels_search', input) as Promise<InstagramReelsSearch.Output>
  }

  async search(input: InstagramSearch.Input): Promise<InstagramSearch.Output> {
    return this.callTool('instagram_search', input) as Promise<InstagramSearch.Output>
  }

  async searchAudio(input: InstagramSearchAudio.Input): Promise<InstagramSearchAudio.Output> {
    return this.callTool('instagram_search_audio', input) as Promise<InstagramSearchAudio.Output>
  }

  async searchFollowers(input: InstagramSearchFollowers.Input): Promise<InstagramSearchFollowers.Output> {
    return this.callTool('instagram_search_followers', input) as Promise<InstagramSearchFollowers.Output>
  }

  async searchFollowing(input: InstagramSearchFollowing.Input): Promise<InstagramSearchFollowing.Output> {
    return this.callTool('instagram_search_following', input) as Promise<InstagramSearchFollowing.Output>
  }

  async searchHashtag(input: InstagramSearchHashtag.Input): Promise<InstagramSearchHashtag.Output> {
    return this.callTool('instagram_search_hashtag', input) as Promise<InstagramSearchHashtag.Output>
  }

  async searchLocations(input: InstagramSearchLocations.Input): Promise<InstagramSearchLocations.Output> {
    return this.callTool('instagram_search_locations', input) as Promise<InstagramSearchLocations.Output>
  }

  async searchProfiles(input: InstagramSearchProfiles.Input): Promise<InstagramSearchProfiles.Output> {
    return this.callTool('instagram_search_profiles', input) as Promise<InstagramSearchProfiles.Output>
  }

  async searchProfilesContact(input: InstagramSearchProfilesContact.Input): Promise<InstagramSearchProfilesContact.Output> {
    return this.callTool('instagram_search_profiles_contact', input) as Promise<InstagramSearchProfilesContact.Output>
  }

  async similarProfiles(input: InstagramSimilarProfiles.Input): Promise<InstagramSimilarProfiles.Output> {
    return this.callTool('instagram_similar_profiles', input) as Promise<InstagramSimilarProfiles.Output>
  }

  async storiesFull(input: InstagramStoriesFull.Input): Promise<InstagramStoriesFull.Output> {
    return this.callTool('instagram_stories_full', input) as Promise<InstagramStoriesFull.Output>
  }

  async storiesThin(input: InstagramStoriesThin.Input): Promise<InstagramStoriesThin.Output> {
    return this.callTool('instagram_stories_thin', input) as Promise<InstagramStoriesThin.Output>
  }

  async story(input: InstagramStory.Input): Promise<InstagramStory.Output> {
    return this.callTool('instagram_story', input) as Promise<InstagramStory.Output>
  }

  async suggestedProfiles(input: InstagramSuggestedProfiles.Input): Promise<InstagramSuggestedProfiles.Output> {
    return this.callTool('instagram_suggested_profiles', input) as Promise<InstagramSuggestedProfiles.Output>
  }

  async taggedPosts(input: InstagramTaggedPosts.Input): Promise<InstagramTaggedPosts.Output> {
    return this.callTool('instagram_tagged_posts', input) as Promise<InstagramTaggedPosts.Output>
  }

  async trendingReels(input: InstagramTrendingReels.Input = {} as InstagramTrendingReels.Input): Promise<InstagramTrendingReels.Output> {
    return this.callTool('instagram_trending_reels', input) as Promise<InstagramTrendingReels.Output>
  }

  async userHighlights(input: InstagramUserHighlights.Input): Promise<InstagramUserHighlights.Output> {
    return this.callTool('instagram_user_highlights', input) as Promise<InstagramUserHighlights.Output>
  }

  async userPosts(input: InstagramUserPosts.Input): Promise<InstagramUserPosts.Output> {
    return this.callTool('instagram_user_posts', input) as Promise<InstagramUserPosts.Output>
  }

  async userReels(input: InstagramUserReels.Input = {} as InstagramUserReels.Input): Promise<InstagramUserReels.Output> {
    return this.callTool('instagram_user_reels', input) as Promise<InstagramUserReels.Output>
  }

  async userReelsLoggedIn(input: InstagramUserReelsLoggedIn.Input = {} as InstagramUserReelsLoggedIn.Input): Promise<InstagramUserReelsLoggedIn.Output> {
    return this.callTool('instagram_user_reels_logged_in', input) as Promise<InstagramUserReelsLoggedIn.Output>
  }

  async userReposts(input: InstagramUserReposts.Input): Promise<InstagramUserReposts.Output> {
    return this.callTool('instagram_user_reposts', input) as Promise<InstagramUserReposts.Output>
  }

  async webReelsSearch(input: InstagramWebReelsSearch.Input): Promise<InstagramWebReelsSearch.Output> {
    return this.callTool('instagram_web_reels_search', input) as Promise<InstagramWebReelsSearch.Output>
  }
}

export class LeadsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async enrich(input: LeadsEnrich.Input): Promise<LeadsEnrich.Output> {
    return this.callTool('lead_list_enrich', input) as Promise<LeadsEnrich.Output>
  }

  async enrichStatus(input: LeadsEnrichStatus.Input): Promise<LeadsEnrichStatus.Output> {
    return this.callTool('lead_list_enrich_status', input) as Promise<LeadsEnrichStatus.Output>
  }

  async import(input: LeadsImport.Input): Promise<LeadsImport.Output> {
    return this.callTool('lead_list_import', input) as Promise<LeadsImport.Output>
  }

  async uploadStart(input: LeadsUploadStart.Input): Promise<LeadsUploadStart.Output> {
    return this.callTool('lead_list_upload_start', input) as Promise<LeadsUploadStart.Output>
  }
}

export class LeadListsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async leadListEnrichCancel(input: LeadListsLeadListEnrichCancel.Input): Promise<LeadListsLeadListEnrichCancel.Output> {
    return this.callTool('lead_list_enrich_cancel', input) as Promise<LeadListsLeadListEnrichCancel.Output>
  }
}

export class LibraryNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async ingest(input: LibraryIngest.Input): Promise<LibraryIngest.Output> {
    return this.callTool('library-ingest', input) as Promise<LibraryIngest.Output>
  }
}

export class LinkedinNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async ad(input: LinkedinAd.Input): Promise<LinkedinAd.Output> {
    return this.callTool('linkedin_ad', input) as Promise<LinkedinAd.Output>
  }

  async ads(input: LinkedinAds.Input): Promise<LinkedinAds.Output> {
    return this.callTool('linkedin_ads', input) as Promise<LinkedinAds.Output>
  }

  async adsSearch(input: LinkedinAdsSearch.Input = {} as LinkedinAdsSearch.Input): Promise<LinkedinAdsSearch.Output> {
    return this.callTool('linkedin_ads_search', input) as Promise<LinkedinAdsSearch.Output>
  }

  async article(input: LinkedinArticle.Input): Promise<LinkedinArticle.Output> {
    return this.callTool('linkedin_article', input) as Promise<LinkedinArticle.Output>
  }

  async commentReactions(input: LinkedinCommentReactions.Input): Promise<LinkedinCommentReactions.Output> {
    return this.callTool('linkedin_comment_reactions', input) as Promise<LinkedinCommentReactions.Output>
  }

  async commentReplies(input: LinkedinCommentReplies.Input): Promise<LinkedinCommentReplies.Output> {
    return this.callTool('linkedin_comment_replies', input) as Promise<LinkedinCommentReplies.Output>
  }

  async company(input: LinkedinCompany.Input): Promise<LinkedinCompany.Output> {
    return this.callTool('linkedin_company', input) as Promise<LinkedinCompany.Output>
  }

  async companyEmployees(input: LinkedinCompanyEmployees.Input): Promise<LinkedinCompanyEmployees.Output> {
    return this.callTool('linkedin_company_employees', input) as Promise<LinkedinCompanyEmployees.Output>
  }

  async companyPosts(input: LinkedinCompanyPosts.Input): Promise<LinkedinCompanyPosts.Output> {
    return this.callTool('linkedin_company_posts', input) as Promise<LinkedinCompanyPosts.Output>
  }

  async companyPostsThin(input: LinkedinCompanyPostsThin.Input): Promise<LinkedinCompanyPostsThin.Output> {
    return this.callTool('linkedin_company_posts_thin', input) as Promise<LinkedinCompanyPostsThin.Output>
  }

  async companyThin(input: LinkedinCompanyThin.Input): Promise<LinkedinCompanyThin.Output> {
    return this.callTool('linkedin_company_thin', input) as Promise<LinkedinCompanyThin.Output>
  }

  async email(input: LinkedinEmail.Input): Promise<LinkedinEmail.Output> {
    return this.callTool('linkedin_email', input) as Promise<LinkedinEmail.Output>
  }

  async group(input: LinkedinGroup.Input = {} as LinkedinGroup.Input): Promise<LinkedinGroup.Output> {
    return this.callTool('linkedin_group', input) as Promise<LinkedinGroup.Output>
  }

  async groupPosts(input: LinkedinGroupPosts.Input): Promise<LinkedinGroupPosts.Output> {
    return this.callTool('linkedin_group_posts', input) as Promise<LinkedinGroupPosts.Output>
  }

  async job(input: LinkedinJob.Input): Promise<LinkedinJob.Output> {
    return this.callTool('linkedin_job', input) as Promise<LinkedinJob.Output>
  }

  async jobs(input: LinkedinJobs.Input): Promise<LinkedinJobs.Output> {
    return this.callTool('linkedin_jobs', input) as Promise<LinkedinJobs.Output>
  }

  async jobsThin(input: LinkedinJobsThin.Input): Promise<LinkedinJobsThin.Output> {
    return this.callTool('linkedin_jobs_thin', input) as Promise<LinkedinJobsThin.Output>
  }

  async post(input: LinkedinPost.Input): Promise<LinkedinPost.Output> {
    return this.callTool('linkedin_post', input) as Promise<LinkedinPost.Output>
  }

  async postComments(input: LinkedinPostComments.Input): Promise<LinkedinPostComments.Output> {
    return this.callTool('linkedin_post_comments', input) as Promise<LinkedinPostComments.Output>
  }

  async postReactions(input: LinkedinPostReactions.Input): Promise<LinkedinPostReactions.Output> {
    return this.callTool('linkedin_post_reactions', input) as Promise<LinkedinPostReactions.Output>
  }

  async postTranscript(input: LinkedinPostTranscript.Input): Promise<LinkedinPostTranscript.Output> {
    return this.callTool('linkedin_post_transcript', input) as Promise<LinkedinPostTranscript.Output>
  }

  async profile(input: LinkedinProfile.Input): Promise<LinkedinProfile.Output> {
    return this.callTool('linkedin_profile', input) as Promise<LinkedinProfile.Output>
  }

  async profileComments(input: LinkedinProfileComments.Input): Promise<LinkedinProfileComments.Output> {
    return this.callTool('linkedin_profile_comments', input) as Promise<LinkedinProfileComments.Output>
  }

  async profilePostsFull(input: LinkedinProfilePostsFull.Input): Promise<LinkedinProfilePostsFull.Output> {
    return this.callTool('linkedin_profile_posts_full', input) as Promise<LinkedinProfilePostsFull.Output>
  }

  async profilePostsThin(input: LinkedinProfilePostsThin.Input): Promise<LinkedinProfilePostsThin.Output> {
    return this.callTool('linkedin_profile_posts_thin', input) as Promise<LinkedinProfilePostsThin.Output>
  }

  async profileReactions(input: LinkedinProfileReactions.Input): Promise<LinkedinProfileReactions.Output> {
    return this.callTool('linkedin_profile_reactions', input) as Promise<LinkedinProfileReactions.Output>
  }

  async profileThin(input: LinkedinProfileThin.Input): Promise<LinkedinProfileThin.Output> {
    return this.callTool('linkedin_profile_thin', input) as Promise<LinkedinProfileThin.Output>
  }

  async searchCompanies(input: LinkedinSearchCompanies.Input): Promise<LinkedinSearchCompanies.Output> {
    return this.callTool('linkedin_search_companies', input) as Promise<LinkedinSearchCompanies.Output>
  }

  async searchGroups(input: LinkedinSearchGroups.Input): Promise<LinkedinSearchGroups.Output> {
    return this.callTool('linkedin_search_groups', input) as Promise<LinkedinSearchGroups.Output>
  }

  async searchLeads(input: LinkedinSearchLeads.Input = {} as LinkedinSearchLeads.Input): Promise<LinkedinSearchLeads.Output> {
    return this.callTool('linkedin_search_leads', input) as Promise<LinkedinSearchLeads.Output>
  }

  async searchPosts(input: LinkedinSearchPosts.Input): Promise<LinkedinSearchPosts.Output> {
    return this.callTool('linkedin_search_posts', input) as Promise<LinkedinSearchPosts.Output>
  }

  async searchPostsFull(input: LinkedinSearchPostsFull.Input): Promise<LinkedinSearchPostsFull.Output> {
    return this.callTool('linkedin_search_posts_full', input) as Promise<LinkedinSearchPostsFull.Output>
  }

  async searchProfiles(input: LinkedinSearchProfiles.Input): Promise<LinkedinSearchProfiles.Output> {
    return this.callTool('linkedin_search_profiles', input) as Promise<LinkedinSearchProfiles.Output>
  }

  async searchProfilesEmail(input: LinkedinSearchProfilesEmail.Input): Promise<LinkedinSearchProfilesEmail.Output> {
    return this.callTool('linkedin_search_profiles_email', input) as Promise<LinkedinSearchProfilesEmail.Output>
  }

  async searchProfilesThin(input: LinkedinSearchProfilesThin.Input): Promise<LinkedinSearchProfilesThin.Output> {
    return this.callTool('linkedin_search_profiles_thin', input) as Promise<LinkedinSearchProfilesThin.Output>
  }

  async searchServices(input: LinkedinSearchServices.Input): Promise<LinkedinSearchServices.Output> {
    return this.callTool('linkedin_search_services', input) as Promise<LinkedinSearchServices.Output>
  }
}

export class TagsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async listMemoryTags(input: TagsListMemoryTags.Input = {} as TagsListMemoryTags.Input): Promise<TagsListMemoryTags.Output> {
    return this.callTool('list-memory-tags', input) as Promise<TagsListMemoryTags.Output>
  }

  async mergeMemoryTags(input: TagsMergeMemoryTags.Input): Promise<TagsMergeMemoryTags.Output> {
    return this.callTool('merge-memory-tags', input) as Promise<TagsMergeMemoryTags.Output>
  }

  async resolveMemoryTags(input: TagsResolveMemoryTags.Input): Promise<TagsResolveMemoryTags.Output> {
    return this.callTool('resolve-memory-tags', input) as Promise<TagsResolveMemoryTags.Output>
  }

  async upsertMemoryTag(input: TagsUpsertMemoryTag.Input): Promise<TagsUpsertMemoryTag.Output> {
    return this.callTool('upsert-memory-tag', input) as Promise<TagsUpsertMemoryTag.Output>
  }
}

export class MapsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async placeIntel(input: MapsPlaceIntel.Input): Promise<MapsPlaceIntel.Output> {
    return this.callTool('maps_place_intel', input) as Promise<MapsPlaceIntel.Output>
  }

  async placeResume(input: MapsPlaceResume.Input): Promise<MapsPlaceResume.Output> {
    return this.callTool('maps_place_resume', input) as Promise<MapsPlaceResume.Output>
  }

  async placeStatus(input: MapsPlaceStatus.Input): Promise<MapsPlaceStatus.Output> {
    return this.callTool('maps_place_status', input) as Promise<MapsPlaceStatus.Output>
  }

  async search(input: MapsSearch.Input): Promise<MapsSearch.Output> {
    return this.callTool('maps_search', input) as Promise<MapsSearch.Output>
  }
}

export class GraphNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async memoryBacklinks(input: GraphMemoryBacklinks.Input): Promise<GraphMemoryBacklinks.Output> {
    return this.callTool('memory-backlinks', input) as Promise<GraphMemoryBacklinks.Output>
  }

  async memoryGraphPath(input: GraphMemoryGraphPath.Input): Promise<GraphMemoryGraphPath.Output> {
    return this.callTool('memory-graph-path', input) as Promise<GraphMemoryGraphPath.Output>
  }

  async memoryGraphUniverse(input: GraphMemoryGraphUniverse.Input): Promise<GraphMemoryGraphUniverse.Output> {
    return this.callTool('memory-graph-universe', input) as Promise<GraphMemoryGraphUniverse.Output>
  }
}

export class CaptureNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async memoryCapture(input: CaptureMemoryCapture.Input): Promise<CaptureMemoryCapture.Output> {
    return this.callTool('memory-capture', input) as Promise<CaptureMemoryCapture.Output>
  }

  async memoryQuestions(input: CaptureMemoryQuestions.Input = {} as CaptureMemoryQuestions.Input): Promise<CaptureMemoryQuestions.Output> {
    return this.callTool('memory-questions', input) as Promise<CaptureMemoryQuestions.Output>
  }

  async prepareMemoryWrite(input: CapturePrepareMemoryWrite.Input): Promise<CapturePrepareMemoryWrite.Output> {
    return this.callTool('prepare-memory-write', input) as Promise<CapturePrepareMemoryWrite.Output>
  }

  async validateMemoryWrite(input: CaptureValidateMemoryWrite.Input): Promise<CaptureValidateMemoryWrite.Output> {
    return this.callTool('validate-memory-write', input) as Promise<CaptureValidateMemoryWrite.Output>
  }
}

export class WorkflowsNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async queryFanout(input: WorkflowsQueryFanout.Input = {} as WorkflowsQueryFanout.Input): Promise<WorkflowsQueryFanout.Output> {
    return this.callTool('query_fanout_workflow', input) as Promise<WorkflowsQueryFanout.Output>
  }

  async rankTracker(input: WorkflowsRankTracker.Input = {} as WorkflowsRankTracker.Input): Promise<WorkflowsRankTracker.Output> {
    return this.callTool('rank_tracker_workflow', input) as Promise<WorkflowsRankTracker.Output>
  }

  async artifactRead(input: WorkflowsArtifactRead.Input): Promise<WorkflowsArtifactRead.Output> {
    return this.callTool('workflow_artifact_read', input) as Promise<WorkflowsArtifactRead.Output>
  }

  async list(input: WorkflowsList.Input = {} as WorkflowsList.Input): Promise<WorkflowsList.Output> {
    return this.callTool('workflow_list', input) as Promise<WorkflowsList.Output>
  }

  async run(input: WorkflowsRun.Input): Promise<WorkflowsRun.Output> {
    return this.callTool('workflow_run', input) as Promise<WorkflowsRun.Output>
  }

  async status(input: WorkflowsStatus.Input): Promise<WorkflowsStatus.Output> {
    return this.callTool('workflow_status', input) as Promise<WorkflowsStatus.Output>
  }

  async step(input: WorkflowsStep.Input): Promise<WorkflowsStep.Output> {
    return this.callTool('workflow_step', input) as Promise<WorkflowsStep.Output>
  }

  async suggest(input: WorkflowsSuggest.Input): Promise<WorkflowsSuggest.Output> {
    return this.callTool('workflow_suggest', input) as Promise<WorkflowsSuggest.Output>
  }
}

export class RedditNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async thread(input: RedditThread.Input): Promise<RedditThread.Output> {
    return this.callTool('reddit_thread', input) as Promise<RedditThread.Output>
  }

  async trending(input: RedditTrending.Input = {} as RedditTrending.Input): Promise<RedditTrending.Output> {
    return this.callTool('reddit_trending', input) as Promise<RedditTrending.Output>
  }
}

export class ResearchNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async organizationCapture(input: ResearchOrganizationCapture.Input): Promise<ResearchOrganizationCapture.Output> {
    return this.callTool('research-organization-capture', input) as Promise<ResearchOrganizationCapture.Output>
  }

  async organizationGet(input: ResearchOrganizationGet.Input): Promise<ResearchOrganizationGet.Output> {
    return this.callTool('research-organization-get', input) as Promise<ResearchOrganizationGet.Output>
  }

  async organizationSearch(input: ResearchOrganizationSearch.Input = {} as ResearchOrganizationSearch.Input): Promise<ResearchOrganizationSearch.Output> {
    return this.callTool('research-organization-search', input) as Promise<ResearchOrganizationSearch.Output>
  }

  async personCapture(input: ResearchPersonCapture.Input): Promise<ResearchPersonCapture.Output> {
    return this.callTool('research-person-capture', input) as Promise<ResearchPersonCapture.Output>
  }

  async personGet(input: ResearchPersonGet.Input): Promise<ResearchPersonGet.Output> {
    return this.callTool('research-person-get', input) as Promise<ResearchPersonGet.Output>
  }

  async personSearch(input: ResearchPersonSearch.Input = {} as ResearchPersonSearch.Input): Promise<ResearchPersonSearch.Output> {
    return this.callTool('research-person-search', input) as Promise<ResearchPersonSearch.Output>
  }
}

export class TablesNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async create(input: TablesCreate.Input): Promise<TablesCreate.Output> {
    return this.callTool('table-create', input) as Promise<TablesCreate.Output>
  }

  async deleteRows(input: TablesDeleteRows.Input): Promise<TablesDeleteRows.Output> {
    return this.callTool('table-delete-rows', input) as Promise<TablesDeleteRows.Output>
  }

  async describe(input: TablesDescribe.Input): Promise<TablesDescribe.Output> {
    return this.callTool('table-describe', input) as Promise<TablesDescribe.Output>
  }

  async drop(input: TablesDrop.Input): Promise<TablesDrop.Output> {
    return this.callTool('table-drop', input) as Promise<TablesDrop.Output>
  }

  async insertRows(input: TablesInsertRows.Input): Promise<TablesInsertRows.Output> {
    return this.callTool('table-insert-rows', input) as Promise<TablesInsertRows.Output>
  }

  async list(input: TablesList.Input = {} as TablesList.Input): Promise<TablesList.Output> {
    return this.callTool('table-list', input) as Promise<TablesList.Output>
  }

  async query(input: TablesQuery.Input): Promise<TablesQuery.Output> {
    return this.callTool('table-query', input) as Promise<TablesQuery.Output>
  }
}

export class RecallNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async temporalRecall(input: RecallTemporalRecall.Input = {} as RecallTemporalRecall.Input): Promise<RecallTemporalRecall.Output> {
    return this.callTool('temporal-recall', input) as Promise<RecallTemporalRecall.Output>
  }
}

export class TwitterNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async article(input: TwitterArticle.Input): Promise<TwitterArticle.Output> {
    return this.callTool('twitter_article', input) as Promise<TwitterArticle.Output>
  }

  async community(input: TwitterCommunity.Input): Promise<TwitterCommunity.Output> {
    return this.callTool('twitter_community', input) as Promise<TwitterCommunity.Output>
  }

  async communityTweets(input: TwitterCommunityTweets.Input): Promise<TwitterCommunityTweets.Output> {
    return this.callTool('twitter_community_tweets', input) as Promise<TwitterCommunityTweets.Output>
  }

  async followers(input: TwitterFollowers.Input): Promise<TwitterFollowers.Output> {
    return this.callTool('twitter_followers', input) as Promise<TwitterFollowers.Output>
  }

  async following(input: TwitterFollowing.Input): Promise<TwitterFollowing.Output> {
    return this.callTool('twitter_following', input) as Promise<TwitterFollowing.Output>
  }

  async profile(input: TwitterProfile.Input): Promise<TwitterProfile.Output> {
    return this.callTool('twitter_profile', input) as Promise<TwitterProfile.Output>
  }

  async replies(input: TwitterReplies.Input): Promise<TwitterReplies.Output> {
    return this.callTool('twitter_replies', input) as Promise<TwitterReplies.Output>
  }

  async search(input: TwitterSearch.Input): Promise<TwitterSearch.Output> {
    return this.callTool('twitter_search', input) as Promise<TwitterSearch.Output>
  }

  async searchCommunities(input: TwitterSearchCommunities.Input): Promise<TwitterSearchCommunities.Output> {
    return this.callTool('twitter_search_communities', input) as Promise<TwitterSearchCommunities.Output>
  }

  async searchUsers(input: TwitterSearchUsers.Input): Promise<TwitterSearchUsers.Output> {
    return this.callTool('twitter_search_users', input) as Promise<TwitterSearchUsers.Output>
  }

  async thread(input: TwitterThread.Input): Promise<TwitterThread.Output> {
    return this.callTool('twitter_thread', input) as Promise<TwitterThread.Output>
  }

  async trends(input: TwitterTrends.Input = {} as TwitterTrends.Input): Promise<TwitterTrends.Output> {
    return this.callTool('twitter_trends', input) as Promise<TwitterTrends.Output>
  }

  async tweet(input: TwitterTweet.Input): Promise<TwitterTweet.Output> {
    return this.callTool('twitter_tweet', input) as Promise<TwitterTweet.Output>
  }

  async tweetTranscript(input: TwitterTweetTranscript.Input): Promise<TwitterTweetTranscript.Output> {
    return this.callTool('twitter_tweet_transcript', input) as Promise<TwitterTweetTranscript.Output>
  }

  async userPosts(input: TwitterUserPosts.Input): Promise<TwitterUserPosts.Output> {
    return this.callTool('twitter_user_posts', input) as Promise<TwitterUserPosts.Output>
  }

  async userTweets(input: TwitterUserTweets.Input): Promise<TwitterUserTweets.Output> {
    return this.callTool('twitter_user_tweets', input) as Promise<TwitterUserTweets.Output>
  }
}

export class VideoNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async frameAnalysis(input: VideoFrameAnalysis.Input): Promise<VideoFrameAnalysis.Output> {
    return this.callTool('video_frame_analysis', input) as Promise<VideoFrameAnalysis.Output>
  }

  async frameAnalysisStatus(input: VideoFrameAnalysisStatus.Input): Promise<VideoFrameAnalysisStatus.Output> {
    return this.callTool('video_frame_analysis_status', input) as Promise<VideoFrameAnalysisStatus.Output>
  }

  async analyzeStart(input: VideoAnalyzeStart.Input): Promise<VideoAnalyzeStart.Output> {
    return this.callTool('video-analyze-start', input) as Promise<VideoAnalyzeStart.Output>
  }

  async analyzeStatus(input: VideoAnalyzeStatus.Input): Promise<VideoAnalyzeStatus.Output> {
    return this.callTool('video-analyze-status', input) as Promise<VideoAnalyzeStatus.Output>
  }
}

export class YoutubeNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async harvest(input: YoutubeHarvest.Input): Promise<YoutubeHarvest.Output> {
    return this.callTool('youtube_harvest', input) as Promise<YoutubeHarvest.Output>
  }

  async transcribe(input: YoutubeTranscribe.Input = {} as YoutubeTranscribe.Input): Promise<YoutubeTranscribe.Output> {
    return this.callTool('youtube_transcribe', input) as Promise<YoutubeTranscribe.Output>
  }
}

export class ZillowNamespace {
  constructor(private readonly callTool: McpToolCallFn) {}

  async agent(input: ZillowAgent.Input): Promise<ZillowAgent.Output> {
    return this.callTool('zillow_agent', input) as Promise<ZillowAgent.Output>
  }

  async property(input: ZillowProperty.Input): Promise<ZillowProperty.Output> {
    return this.callTool('zillow_property', input) as Promise<ZillowProperty.Output>
  }

  async search(input: ZillowSearch.Input): Promise<ZillowSearch.Output> {
    return this.callTool('zillow_search', input) as Promise<ZillowSearch.Output>
  }
}

export class GeneratedMcpToolsClient {
  readonly access: AccessNamespace
  readonly vaults: VaultsNamespace
  readonly other: OtherNamespace
  readonly amazon: AmazonNamespace
  readonly analytics: AnalyticsNamespace
  readonly web: WebNamespace
  readonly artifacts: ArtifactsNamespace
  readonly browser: BrowserNamespace
  readonly support: SupportNamespace
  readonly memory: MemoryNamespace
  readonly connections: ConnectionsNamespace
  readonly serpIntelligence: SerpIntelligenceNamespace
  readonly commons: CommonsNamespace
  readonly storage: StorageNamespace
  readonly editorial: EditorialNamespace
  readonly channels: ChannelsNamespace
  readonly webhooks: WebhooksNamespace
  readonly billing: BillingNamespace
  readonly crm: CrmNamespace
  readonly directory: DirectoryNamespace
  readonly facebook: FacebookNamespace
  readonly facts: FactsNamespace
  readonly reviews: ReviewsNamespace
  readonly googleAds: GoogleAdsNamespace
  readonly search: SearchNamespace
  readonly images: ImagesNamespace
  readonly instagram: InstagramNamespace
  readonly leads: LeadsNamespace
  readonly leadLists: LeadListsNamespace
  readonly library: LibraryNamespace
  readonly linkedin: LinkedinNamespace
  readonly tags: TagsNamespace
  readonly maps: MapsNamespace
  readonly graph: GraphNamespace
  readonly capture: CaptureNamespace
  readonly workflows: WorkflowsNamespace
  readonly reddit: RedditNamespace
  readonly research: ResearchNamespace
  readonly tables: TablesNamespace
  readonly recall: RecallNamespace
  readonly twitter: TwitterNamespace
  readonly video: VideoNamespace
  readonly youtube: YoutubeNamespace
  readonly zillow: ZillowNamespace

  constructor(callTool: McpToolCallFn) {
    this.access = new AccessNamespace(callTool)
    this.vaults = new VaultsNamespace(callTool)
    this.other = new OtherNamespace(callTool)
    this.amazon = new AmazonNamespace(callTool)
    this.analytics = new AnalyticsNamespace(callTool)
    this.web = new WebNamespace(callTool)
    this.artifacts = new ArtifactsNamespace(callTool)
    this.browser = new BrowserNamespace(callTool)
    this.support = new SupportNamespace(callTool)
    this.memory = new MemoryNamespace(callTool)
    this.connections = new ConnectionsNamespace(callTool)
    this.serpIntelligence = new SerpIntelligenceNamespace(callTool)
    this.commons = new CommonsNamespace(callTool)
    this.storage = new StorageNamespace(callTool)
    this.editorial = new EditorialNamespace(callTool)
    this.channels = new ChannelsNamespace(callTool)
    this.webhooks = new WebhooksNamespace(callTool)
    this.billing = new BillingNamespace(callTool)
    this.crm = new CrmNamespace(callTool)
    this.directory = new DirectoryNamespace(callTool)
    this.facebook = new FacebookNamespace(callTool)
    this.facts = new FactsNamespace(callTool)
    this.reviews = new ReviewsNamespace(callTool)
    this.googleAds = new GoogleAdsNamespace(callTool)
    this.search = new SearchNamespace(callTool)
    this.images = new ImagesNamespace(callTool)
    this.instagram = new InstagramNamespace(callTool)
    this.leads = new LeadsNamespace(callTool)
    this.leadLists = new LeadListsNamespace(callTool)
    this.library = new LibraryNamespace(callTool)
    this.linkedin = new LinkedinNamespace(callTool)
    this.tags = new TagsNamespace(callTool)
    this.maps = new MapsNamespace(callTool)
    this.graph = new GraphNamespace(callTool)
    this.capture = new CaptureNamespace(callTool)
    this.workflows = new WorkflowsNamespace(callTool)
    this.reddit = new RedditNamespace(callTool)
    this.research = new ResearchNamespace(callTool)
    this.tables = new TablesNamespace(callTool)
    this.recall = new RecallNamespace(callTool)
    this.twitter = new TwitterNamespace(callTool)
    this.video = new VideoNamespace(callTool)
    this.youtube = new YoutubeNamespace(callTool)
    this.zillow = new ZillowNamespace(callTool)
  }
}
