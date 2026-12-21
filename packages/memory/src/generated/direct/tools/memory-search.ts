export interface Input {
  /**
   * Caller API key. Optional when the MCP session is authenticated.
   */
  apiKey?: string;
  /**
   * Session identifier. Optional; defaults to the current MCP session.
   */
  sessionId?: string;
  /**
   * Exact logical vault handle to search. Omit to search every entitled vault.
   */
  vault?: string;
  /**
   * Folder path inside the vault, such as Projects/Client Projects. Limits the search to notes in that folder and its subfolders. Folder names appear in each result and in folders.
   */
  folder?: string;
  /**
   * A focused search query with any distinctive names or wording.
   */
  query: string;
  /**
   * Quick for a known note, standard for a narrower search, and deep for broad recall. Defaults to deep.
   */
  depth?: "quick" | "standard" | "deep";
  /**
   * Original human wording. Used as a distinct query variant when useful and logged for quality review.
   */
  userMessage?: string;
  /**
   * Caller-provided focused query variants. The planner deduplicates these with query, original wording, and tag/entity terms.
   *
   * @minItems 2
   * @maxItems 4
   */
  queries?: [string, string] | [string, string, string] | [string, string, string, string];
  /**
   * Named entities or exact terms used to form a focused query variant.
   *
   * @maxItems 20
   */
  entities?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ];
  /**
   * Exact canonical tags used for tag-channel retrieval and filtering.
   *
   * @maxItems 20
   */
  tags?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ];
  /**
   * Whether a note must match any or all supplied tags. Default any.
   */
  tagMode?: "any" | "all";
  /**
   * Exact persisted note-kind filter.
   */
  kind?: "note" | "library" | "capture" | "decision" | "message";
  /**
   * Exact props.type filter.
   */
  type?: string;
  /**
   * Inclusive lower bound for note updatedAt.
   */
  dateFrom?: string;
  /**
   * Inclusive upper bound for note updatedAt.
   */
  dateTo?: string;
  /**
   * Exact equality filters for primitive note props.
   */
  metadata?: {
    [k: string]: string | number | boolean;
  };
  /**
   * Number of variants. Default 3.
   */
  queryVariantCount?: number;
  /**
   * Total fused candidates before final reranking. Default 50.
   */
  candidatePool?: number;
  /**
   * Strong preliminary notes whose graph neighborhoods are considered. Default 8.
   */
  graphSeedCount?: number;
  /**
   * Graph expansion depth. Bounded to exactly one hop.
   */
  graphDepth?: 1;
  /**
   * Maximum outgoing-link plus backlink neighbors per seed. Default 5.
   */
  graphNeighborsPerSeed?: number;
  /**
   * Final results retained after reranking. Default 30.
   */
  rerankTopN?: number;
  /**
   * Deprecated compatibility alias for rerankTopN. Prefer rerankTopN; default remains 30.
   */
  topK?: number;
  /**
   * Also search individually accepted shares. Default true. Exact note metadata filters exclude shares without accessible metadata.
   */
  includeShared?: boolean;
  /**
   * How much text to return, in characters. Omit it for a normal-sized answer for the chosen depth. Pass a larger number, up to 240000, when more passages and longer passages in one call are worth the context; pass a smaller one for a brief answer.
   */
  maxResultChars?: number;
}

export type Output =
  | {
      ok: boolean;
      vault?: string;
      vaultsSearched?: string[];
      planner?: {
        queryVariants: string[];
        candidatePool: number;
        graphSeedCount: number;
        graphDepth: number;
        graphNeighborsPerSeed: number;
        rerankTopN: number;
        seeds: string[];
        graphCandidatesAdded: number;
      };
      rerank?: {
        applied: boolean;
        provider: string;
        fallbackReason?: string;
      };
      results?: {
        text: string;
        source: string;
        score: number;
        originalScore: number;
        rerankScore?: number;
        vault?: string;
        sharedBy?: string;
        shareId?: string;
        path?: string;
        folder?: string;
        heading?: string;
        /**
         * Set when the match is a CRM or Research record. The text is a passage from it; read the whole record with the tool named in readWith.
         */
        record?: {
          type: string;
          id: string;
          readWith: string;
        };
        matchChannels: (
          "semantic" | "tag" | "metadata" | "graph" | "path" | "heading" | "lexical" | "passage" | "scoped"
        )[];
        matchedQueries: string[];
        graphFrom: string[];
      }[];
      /**
       * Folders that hold the returned matches, most matches first. Pass one as folder to search inside it.
       */
      folders?: {
        vault: string;
        folder: string;
        matches: number;
      }[];
      /**
       * CRM or Research records named in the query. Read one with the tool in readWith; a record may also appear in results with record set.
       */
      entities?: {
        domain: string;
        entityId: string;
        displayName: string;
        matchedOn: "name" | "alias" | "email" | "mention";
        readWith: string;
      }[];
      semanticUnavailable?: boolean;
      omittedResults?: number;
      evidence?: {
        notes: {
          vault: string;
          path: string;
          title: string;
          revision: number;
          updatedAt: string;
          kind: string;
          origin: string;
          text: string;
          truncated: boolean;
          shareId?: string;
          /**
           * Whether this is the exact match, a note connected by a returned recorded link, or a search result without a verified link.
           */
          relevance: "exact_anchor" | "recorded_connection" | "search_match";
        }[];
        connections: {
          source: {
            vault: string;
            path: string;
          };
          target: {
            vault: string;
            path: string;
          };
          relationship: string;
        }[];
        omittedNotes: number;
        omittedConnections: number;
      };
      error?: string;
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
    }
  | {
      idempotencyKey?: string;
      operation?: {
        runId: string | null;
        idempotencyKey: string;
        state: string;
      };
      error_code: string;
      error_type: string;
      message: string;
      retryable: boolean;
      retry_after_seconds?: number;
      charge_status?: string;
      details?: {
        [k: string]: unknown;
      };
    };
