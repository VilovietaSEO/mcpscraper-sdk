export interface Input {
  /**
   * Caller API key (Bearer secret). Optional when the MCP session is already authenticated; the server resolves auth from the session.
   */
  apiKey?: string;
  /**
   * Session identifier used to resolve the active vault and per-session state. Optional; defaults to the current MCP session.
   */
  sessionId?: string;
  /**
   * Vault to deposit into. Optional and normally omitted: raw scrapes always default to Library. Override only for a deliberate nonstandard migration.
   */
  vault?: string;
  /**
   * Short human-readable title for the item; used to build the stored path. Must be non-empty.
   */
  title: string;
  /**
   * The full captured text (scrape, transcript or tool output) to store and index, unchanged. Do not summarize or reformat it; pass sections to outline it. Must be non-empty.
   */
  content: string;
  /**
   * Provenance of the content, e.g. a URL or tool name. Must be non-empty.
   */
  source: string;
  /**
   * ISO-8601 capture timestamp. Defaults to now and seeds the storage path with title. Preserve this timestamp and title on retries; omitting it can create another note.
   */
  capturedAt?: string;
  /**
   * Retrieval-ready source summary. Optional; a provenance summary is generated when omitted.
   */
  summary?: string;
  /**
   * Reviewed canonical tags. Tags resolve against the account's existing vocabulary; new tags require a one-line description. When omitted, only deterministic source-provenance tags are recorded.
   *
   * @maxItems 8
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
    | [string, string, string, string, string, string, string, string];
  /**
   * One-line meaning for any supplied tag that is new to the account, keyed by tag.
   */
  tagDescriptions?: {
    [k: string]: string;
  };
  /**
   * Reviewed same-vault Library note paths.
   */
  related?: string[];
  /**
   * Reviewed cross-vault references in Vault::path.md form.
   */
  relatedVaultNotes?: string[];
  /**
   * Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.
   *
   * @maxItems 200
   */
  sections?: {
    /**
     * Topic label for the passage that starts here.
     */
    title: string;
    /**
     * The first words of that passage, copied exactly from content.
     */
    startsWith: string;
  }[];
}

export type Output =
  | {
      /**
       * True when the item was stored; false on auth/scope error.
       */
      ok: boolean;
      /**
       * The vault the item was stored in (after defaulting).
       */
      vault?: string;
      /**
       * Internal id of the created note.
       */
      noteId?: string;
      /**
       * Vault-relative path the item was stored at (under library/...).
       */
      path?: string;
      /**
       * Number of search chunks indexed (0 if embedding failed but the note still saved).
       */
      indexed?: number;
      /**
       * Recommended extraction action after the raw Library source is safe.
       */
      nextStep?: string;
      /**
       * Machine-readable denial code when ok is false: quota_exceeded or free_cost_cap.
       */
      code?: string;
      /**
       * Human-readable failure reason when ok is false.
       */
      error?: string;
      /**
       * How this note's structure reads to the search index. Fix every issue marked fix the next time you write this note.
       */
      format?: {
        chars: number;
        headings: number;
        outlineSections: number;
        autoParts: number;
        longestUnstructured: {
          chars: number;
          under: string;
        };
        issues: {
          code: string;
          severity: "reject" | "fix" | "note";
          where: string;
          message: string;
        }[];
      };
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
