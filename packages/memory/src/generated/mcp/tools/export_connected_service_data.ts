export interface Input {
  /**
   * A tenant-owned connectionId from list_service_connections.
   */
  connectionId: string;
  /**
   * Dataset. Auto selects the provider default, including Slack messages when a conversation selection is supplied.
   */
  dataset?:
    | "auto"
    | "emails"
    | "calendar_events"
    | "zoom_recordings"
    | "zoom_transcripts"
    | "slack_channel_messages"
    | "meta_ads_insights"
    | "search_console_performance"
    | "google_analytics_reports"
    | "bing_webmaster_reports"
    | "resend_data"
    | "resend_emails"
    | "resend_received_emails"
    | "resend_logs"
    | "resend_contacts"
    | "resend_broadcasts"
    | "resend_templates";
  /**
   * Select Bing sites and reports. Omit to export all accessible sites.
   */
  bing?: {
    /**
     * Exact Bing site URLs from list-sites, including protocol and trailing slash. Omit to discover all accessible sites, capped at 100.
     *
     * @minItems 1
     * @maxItems 100
     */
    siteUrls?: [string, ...string[]];
    /**
     * Report groups to save for each site: search-performance, queries, pages, crawl or current sitemaps. Defaults to all five.
     *
     * @minItems 1
     * @maxItems 5
     */
    reports?:
      | ["search-performance" | "queries" | "pages" | "crawl" | "sitemaps"]
      | [
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
        ]
      | [
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
        ]
      | [
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
        ]
      | [
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
          "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
        ];
  };
  /**
   * GA4 aggregate report selection and filters.
   */
  googleAnalytics?: {
    /**
     * Explicit GA4 properties. Omit to discover accessible properties, capped at 100; larger accounts must select a subset.
     *
     * @minItems 1
     * @maxItems 100
     */
    propertyIds?: [string, ...string[]];
    /**
     * GA4 dimension API names; rows are ordered by these dimensions. Empty requests an aggregate report.
     *
     * @maxItems 9
     */
    dimensions?:
      | []
      | [string]
      | [string, string]
      | [string, string, string]
      | [string, string, string, string]
      | [string, string, string, string, string]
      | [string, string, string, string, string, string]
      | [string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string, string];
    /**
     * GA4 metric API names to export.
     *
     * @minItems 1
     * @maxItems 10
     */
    metrics?:
      | [string]
      | [string, string]
      | [string, string, string]
      | [string, string, string, string]
      | [string, string, string, string, string]
      | [string, string, string, string, string, string]
      | [string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string, string, string];
    /**
     * Provider-native GA4 dimension FilterExpression; metrics cannot appear here.
     */
    dimensionFilter?: {
      [k: string]: unknown;
    };
    /**
     * Provider-native GA4 metric FilterExpression applied after aggregation.
     */
    metricFilter?: {
      [k: string]: unknown;
    };
  };
  /**
   * One Slack conversation ID. The export never joins conversations.
   */
  channelId?: string;
  /**
   * Specific Slack conversation IDs.
   *
   * @minItems 1
   * @maxItems 50
   */
  channelIds?: [string, ...string[]];
  /**
   * Discover and export Slack types. im means DMs. mpim means group DMs. Use instead of IDs.
   *
   * @minItems 1
   * @maxItems 4
   */
  slackConversationTypes?:
    | ["public_channel" | "private_channel" | "im" | "mpim"]
    | ["public_channel" | "private_channel" | "im" | "mpim", "public_channel" | "private_channel" | "im" | "mpim"]
    | [
        "public_channel" | "private_channel" | "im" | "mpim",
        "public_channel" | "private_channel" | "im" | "mpim",
        "public_channel" | "private_channel" | "im" | "mpim"
      ]
    | [
        "public_channel" | "private_channel" | "im" | "mpim",
        "public_channel" | "private_channel" | "im" | "mpim",
        "public_channel" | "private_channel" | "im" | "mpim",
        "public_channel" | "private_channel" | "im" | "mpim"
      ];
  /**
   * Match literal keywords, exact @mentions, or both.
   */
  slackFilter?: {
    /**
     * Case-insensitive literal phrase in message text.
     */
    keyword?: string;
    /**
     * Use me for yourself or get a Slack user ID with lookup-user-by-email.
     */
    mentionedUser?: string;
  };
  /**
   * Include new replies to older parents. Use slackNext for incremental exports.
   */
  includeOlderThreads?: boolean;
  /**
   * Include Slack thread replies.
   */
  includeThreads?: boolean;
  /**
   * Export all retained Slack history. Excludes from, lastDays and continuation.
   */
  allTime?: boolean;
  /**
   * Days ending at to, or now. Defaults to 7. Use instead of from.
   */
  lastDays?: number;
  /**
   * Inclusive range start.
   */
  from?: string;
  /**
   * Exclusive range end. Defaults to now.
   */
  to?: string;
  /**
   * Maximum rows for this call.
   */
  maxItems?: number;
  /**
   * Choose artifact to request a private JSONL download at any size.
   */
  delivery?: "auto" | "artifact";
  /**
   * Pass the complete object returned by a partial export unchanged.
   */
  continuation?: {
    /**
     * Opaque continuation cursor returned by the previous page; omit for the first page.
     */
    cursor: string;
    /**
     * Inclusive ISO 8601 lower time bound.
     */
    from: string;
    /**
     * Exclusive ISO 8601 upper time bound.
     */
    to: string;
    /**
     * Connected-service dataset to export in this operation.
     */
    dataset:
      | "emails"
      | "calendar_events"
      | "zoom_recordings"
      | "zoom_transcripts"
      | "slack_channel_messages"
      | "meta_ads_insights"
      | "search_console_performance"
      | "google_analytics_reports"
      | "bing_webmaster_reports"
      | "resend_data"
      | "resend_emails"
      | "resend_received_emails"
      | "resend_logs"
      | "resend_contacts"
      | "resend_broadcasts"
      | "resend_templates";
    /**
     * Read, write, and administrative permissions granted to this member or key.
     */
    scope?: {
      /**
       * Bing report and site selection, preserved unchanged when resuming an export.
       */
      bing?: {
        /**
         * Exact Bing site URLs from list-sites, including protocol and trailing slash. Omit to discover all accessible sites, capped at 100.
         *
         * @minItems 1
         * @maxItems 100
         */
        siteUrls?: [string, ...string[]];
        /**
         * Report groups to save for each site: search-performance, queries, pages, crawl or current sitemaps. Defaults to all five.
         *
         * @minItems 1
         * @maxItems 5
         */
        reports?:
          | ["search-performance" | "queries" | "pages" | "crawl" | "sitemaps"]
          | [
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
            ]
          | [
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
            ]
          | [
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
            ]
          | [
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
              "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
            ];
      };
      /**
       * Exact GA4 property selection, dimensions, metrics and filters preserved from the original export.
       */
      googleAnalytics?: {
        /**
         * Explicit GA4 properties. Omit to discover accessible properties, capped at 100; larger accounts must select a subset.
         *
         * @minItems 1
         * @maxItems 100
         */
        propertyIds?: [string, ...string[]];
        /**
         * GA4 dimension API names; rows are ordered by these dimensions. Empty requests an aggregate report.
         *
         * @maxItems 9
         */
        dimensions?:
          | []
          | [string]
          | [string, string]
          | [string, string, string]
          | [string, string, string, string]
          | [string, string, string, string, string]
          | [string, string, string, string, string, string]
          | [string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string, string];
        /**
         * GA4 metric API names to export.
         *
         * @minItems 1
         * @maxItems 10
         */
        metrics?:
          | [string]
          | [string, string]
          | [string, string, string]
          | [string, string, string, string]
          | [string, string, string, string, string]
          | [string, string, string, string, string, string]
          | [string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string, string, string];
        /**
         * Provider-native GA4 dimension FilterExpression; metrics cannot appear here.
         */
        dimensionFilter?: {
          [k: string]: unknown;
        };
        /**
         * Provider-native GA4 metric FilterExpression applied after aggregation.
         */
        metricFilter?: {
          [k: string]: unknown;
        };
      };
      /**
       * Slack export options for the selected connected-service dataset.
       */
      slack?: {
        /**
         * Slack channel identifier returned by the connected service.
         */
        channelId?: string;
        /**
         * Original ordered Slack conversation IDs.
         *
         * @minItems 1
         * @maxItems 50
         */
        channelIds?: [string, ...string[]];
        /**
         * Discover and export Slack types. im means DMs. mpim means group DMs. Use instead of IDs.
         *
         * @minItems 1
         * @maxItems 4
         */
        slackConversationTypes?:
          | ["public_channel" | "private_channel" | "im" | "mpim"]
          | ["public_channel" | "private_channel" | "im" | "mpim", "public_channel" | "private_channel" | "im" | "mpim"]
          | [
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim"
            ]
          | [
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim"
            ];
        /**
         * When true, include Slack thread replies with channel history.
         */
        includeThreads: boolean;
        /**
         * Match literal keywords, exact @mentions, or both.
         */
        slackFilter?: {
          /**
           * Case-insensitive literal phrase in message text.
           */
          keyword?: string;
          /**
           * Use me for yourself or get a Slack user ID with lookup-user-by-email.
           */
          mentionedUser?: string;
        };
        /**
         * Original setting for new replies to older parent messages.
         */
        includeOlderThreads?: boolean;
      };
    };
  };
  /**
   * Legacy resume input. When used, also pass the exact original from, to, and dataset. Prefer continuation.
   */
  cursor?: string;
}

export type Output =
  | {
      ok: boolean;
      exportId?: string;
      status?: "complete" | "partial";
      providerConfigKey?: string;
      dataset?:
        | "emails"
        | "calendar_events"
        | "zoom_recordings"
        | "zoom_transcripts"
        | "slack_channel_messages"
        | "meta_ads_insights"
        | "search_console_performance"
        | "google_analytics_reports"
        | "bing_webmaster_reports"
        | "resend_data"
        | "resend_emails"
        | "resend_received_emails"
        | "resend_logs"
        | "resend_contacts"
        | "resend_broadcasts"
        | "resend_templates";
      range?: {
        from: string;
        to: string;
      };
      scope?: {
        /**
         * Bing report and site selection, preserved unchanged when resuming an export.
         */
        bing?: {
          /**
           * Exact Bing site URLs from list-sites, including protocol and trailing slash. Omit to discover all accessible sites, capped at 100.
           *
           * @minItems 1
           * @maxItems 100
           */
          siteUrls?: [string, ...string[]];
          /**
           * Report groups to save for each site: search-performance, queries, pages, crawl or current sitemaps. Defaults to all five.
           *
           * @minItems 1
           * @maxItems 5
           */
          reports:
            | ["search-performance" | "queries" | "pages" | "crawl" | "sitemaps"]
            | [
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
              ]
            | [
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
              ]
            | [
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
              ]
            | [
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
              ];
        };
        /**
         * Exact GA4 property selection, dimensions, metrics and filters preserved from the original export.
         */
        googleAnalytics?: {
          /**
           * Explicit GA4 properties. Omit to discover accessible properties, capped at 100; larger accounts must select a subset.
           *
           * @minItems 1
           * @maxItems 100
           */
          propertyIds?: [string, ...string[]];
          /**
           * GA4 dimension API names; rows are ordered by these dimensions. Empty requests an aggregate report.
           *
           * @maxItems 9
           */
          dimensions:
            | []
            | [string]
            | [string, string]
            | [string, string, string]
            | [string, string, string, string]
            | [string, string, string, string, string]
            | [string, string, string, string, string, string]
            | [string, string, string, string, string, string, string]
            | [string, string, string, string, string, string, string, string]
            | [string, string, string, string, string, string, string, string, string];
          /**
           * GA4 metric API names to export.
           *
           * @minItems 1
           * @maxItems 10
           */
          metrics:
            | [string]
            | [string, string]
            | [string, string, string]
            | [string, string, string, string]
            | [string, string, string, string, string]
            | [string, string, string, string, string, string]
            | [string, string, string, string, string, string, string]
            | [string, string, string, string, string, string, string, string]
            | [string, string, string, string, string, string, string, string, string]
            | [string, string, string, string, string, string, string, string, string, string];
          /**
           * Provider-native GA4 dimension FilterExpression; metrics cannot appear here.
           */
          dimensionFilter?: {
            [k: string]: unknown;
          };
          /**
           * Provider-native GA4 metric FilterExpression applied after aggregation.
           */
          metricFilter?: {
            [k: string]: unknown;
          };
        };
        slack?: {
          channelId?: string;
          /**
           * Original ordered Slack conversation IDs.
           *
           * @minItems 1
           * @maxItems 50
           */
          channelIds?: [string, ...string[]];
          /**
           * Discover and export Slack types. im means DMs. mpim means group DMs. Use instead of IDs.
           *
           * @minItems 1
           * @maxItems 4
           */
          slackConversationTypes?:
            | ["public_channel" | "private_channel" | "im" | "mpim"]
            | [
                "public_channel" | "private_channel" | "im" | "mpim",
                "public_channel" | "private_channel" | "im" | "mpim"
              ]
            | [
                "public_channel" | "private_channel" | "im" | "mpim",
                "public_channel" | "private_channel" | "im" | "mpim",
                "public_channel" | "private_channel" | "im" | "mpim"
              ]
            | [
                "public_channel" | "private_channel" | "im" | "mpim",
                "public_channel" | "private_channel" | "im" | "mpim",
                "public_channel" | "private_channel" | "im" | "mpim",
                "public_channel" | "private_channel" | "im" | "mpim"
              ];
          includeThreads: boolean;
          /**
           * Match literal keywords, exact @mentions, or both.
           */
          slackFilter?: {
            /**
             * Case-insensitive literal phrase in message text.
             */
            keyword?: string;
            /**
             * Use me for yourself or get a Slack user ID with lookup-user-by-email.
             */
            mentionedUser?: string;
          };
          /**
           * Original setting for new replies to older parent messages.
           */
          includeOlderThreads?: boolean;
        };
      };
      counts?: {
        pages: number;
        listed: number;
        exported: number;
        failed: number;
        bytes: number;
      };
      complete?: boolean;
      records?: unknown[];
      preview?: unknown[];
      artifact?: {
        artifactId: string;
        filename: string;
        contentType: "application/x-ndjson";
        bytes: number;
        sha256: string;
        expiresAt: string;
        downloadUrl: string | null;
        downloadUrlExpiresAt: string | null;
        readback: {
          tool: "report_artifact_read";
          arguments: {
            artifactId: string;
            offset: 0;
            maxBytes: 20000;
          };
          continuation: string;
        };
      };
      continuation?: {
        cursor: string;
        from: string;
        to: string;
        dataset:
          | "emails"
          | "calendar_events"
          | "zoom_recordings"
          | "zoom_transcripts"
          | "slack_channel_messages"
          | "meta_ads_insights"
          | "search_console_performance"
          | "google_analytics_reports"
          | "bing_webmaster_reports"
          | "resend_data"
          | "resend_emails"
          | "resend_received_emails"
          | "resend_logs"
          | "resend_contacts"
          | "resend_broadcasts"
          | "resend_templates";
        scope?: {
          /**
           * Bing report and site selection, preserved unchanged when resuming an export.
           */
          bing?: {
            /**
             * Exact Bing site URLs from list-sites, including protocol and trailing slash. Omit to discover all accessible sites, capped at 100.
             *
             * @minItems 1
             * @maxItems 100
             */
            siteUrls?: [string, ...string[]];
            /**
             * Report groups to save for each site: search-performance, queries, pages, crawl or current sitemaps. Defaults to all five.
             *
             * @minItems 1
             * @maxItems 5
             */
            reports:
              | ["search-performance" | "queries" | "pages" | "crawl" | "sitemaps"]
              | [
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
                ]
              | [
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
                ]
              | [
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
                ]
              | [
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps",
                  "search-performance" | "queries" | "pages" | "crawl" | "sitemaps"
                ];
          };
          /**
           * Exact GA4 property selection, dimensions, metrics and filters preserved from the original export.
           */
          googleAnalytics?: {
            /**
             * Explicit GA4 properties. Omit to discover accessible properties, capped at 100; larger accounts must select a subset.
             *
             * @minItems 1
             * @maxItems 100
             */
            propertyIds?: [string, ...string[]];
            /**
             * GA4 dimension API names; rows are ordered by these dimensions. Empty requests an aggregate report.
             *
             * @maxItems 9
             */
            dimensions:
              | []
              | [string]
              | [string, string]
              | [string, string, string]
              | [string, string, string, string]
              | [string, string, string, string, string]
              | [string, string, string, string, string, string]
              | [string, string, string, string, string, string, string]
              | [string, string, string, string, string, string, string, string]
              | [string, string, string, string, string, string, string, string, string];
            /**
             * GA4 metric API names to export.
             *
             * @minItems 1
             * @maxItems 10
             */
            metrics:
              | [string]
              | [string, string]
              | [string, string, string]
              | [string, string, string, string]
              | [string, string, string, string, string]
              | [string, string, string, string, string, string]
              | [string, string, string, string, string, string, string]
              | [string, string, string, string, string, string, string, string]
              | [string, string, string, string, string, string, string, string, string]
              | [string, string, string, string, string, string, string, string, string, string];
            /**
             * Provider-native GA4 dimension FilterExpression; metrics cannot appear here.
             */
            dimensionFilter?: {
              [k: string]: unknown;
            };
            /**
             * Provider-native GA4 metric FilterExpression applied after aggregation.
             */
            metricFilter?: {
              [k: string]: unknown;
            };
          };
          slack?: {
            channelId?: string;
            /**
             * Original ordered Slack conversation IDs.
             *
             * @minItems 1
             * @maxItems 50
             */
            channelIds?: [string, ...string[]];
            /**
             * Discover and export Slack types. im means DMs. mpim means group DMs. Use instead of IDs.
             *
             * @minItems 1
             * @maxItems 4
             */
            slackConversationTypes?:
              | ["public_channel" | "private_channel" | "im" | "mpim"]
              | [
                  "public_channel" | "private_channel" | "im" | "mpim",
                  "public_channel" | "private_channel" | "im" | "mpim"
                ]
              | [
                  "public_channel" | "private_channel" | "im" | "mpim",
                  "public_channel" | "private_channel" | "im" | "mpim",
                  "public_channel" | "private_channel" | "im" | "mpim"
                ]
              | [
                  "public_channel" | "private_channel" | "im" | "mpim",
                  "public_channel" | "private_channel" | "im" | "mpim",
                  "public_channel" | "private_channel" | "im" | "mpim",
                  "public_channel" | "private_channel" | "im" | "mpim"
                ];
            includeThreads: boolean;
            /**
             * Match literal keywords, exact @mentions, or both.
             */
            slackFilter?: {
              /**
               * Case-insensitive literal phrase in message text.
               */
              keyword?: string;
              /**
               * Use me for yourself or get a Slack user ID with lookup-user-by-email.
               */
              mentionedUser?: string;
            };
            /**
             * Original setting for new replies to older parent messages.
             */
            includeOlderThreads?: boolean;
          };
        };
      } | null;
      zoomNext?: {
        from: string;
        dataset: "zoom_recordings" | "zoom_transcripts";
      };
      /**
       * Pass these fields with the same connectionId for the next incremental Slack export. Present only after the full window completes.
       */
      slackNext?: {
        from: string;
        channelIds?: string[];
        /**
         * Discover and export Slack types. im means DMs. mpim means group DMs. Use instead of IDs.
         *
         * @minItems 1
         * @maxItems 4
         */
        slackConversationTypes?:
          | ["public_channel" | "private_channel" | "im" | "mpim"]
          | ["public_channel" | "private_channel" | "im" | "mpim", "public_channel" | "private_channel" | "im" | "mpim"]
          | [
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim"
            ]
          | [
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim",
              "public_channel" | "private_channel" | "im" | "mpim"
            ];
        includeThreads: boolean;
        includeOlderThreads: boolean;
        /**
         * Match literal keywords, exact @mentions, or both.
         */
        slackFilter?: {
          /**
           * Case-insensitive literal phrase in message text.
           */
          keyword?: string;
          /**
           * Use me for yourself or get a Slack user ID with lookup-user-by-email.
           */
          mentionedUser?: string;
        };
      };
      warnings?: string[];
      untrustedContent?: boolean;
      error: string | null;
    }
  | {
      delivery: {
        mode: "artifact";
        status: "complete" | "partial" | "unavailable";
        retainedRepresentation: "formatted-tool-result";
        sourceIsError: boolean;
        artifacts: {
          artifactId: string;
          filename: string;
          contentType: string;
          bytes: number;
          sha256: string;
          expiresAt: string;
          capabilities: string[];
          downloadUrl: string | null;
          downloadUrlExpiresAt: string | null;
          downloadState: "available" | "local" | "unavailable";
        }[];
        availableExports?: {
          artifactId: string;
          sourceArtifactId: string;
          filename: "result.md";
          contentType: "text/markdown; charset=utf-8";
          state: "on-demand";
        }[];
        downloadLinksOmitted: boolean;
        scopeOmittedFields: number;
        storageFailure: {
          artifactId: string | null;
          outcome: "unknown" | "bytes-stored-metadata-pending" | "failed";
        } | null;
        nextAction: string;
      };
      preview: string;
      scope: {
        [k: string]: string | number | boolean | null;
      };
      recovery: {
        idempotencyKey?: string;
        operationId?: string;
        runId?: string;
        jobId?: string;
        operation?: {
          runId: string | null;
          idempotencyKey: string;
          state: string;
        };
      };
    };
