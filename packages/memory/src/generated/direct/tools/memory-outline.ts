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
   * Vault that holds the note. Optional; defaults to the session active vault, then the first vault the caller is entitled to.
   */
  vault?: string;
  /**
   * Exact vault-relative path of the saved note to outline, e.g. library/interview-transcript.
   */
  path: string;
  /**
   * Outline for verbatim text that has no headings, such as a transcript. Each entry names a topic and gives the first words of the passage where it starts, copied exactly from content. The text is stored unchanged; the outline splits and labels it for search. Omit to keep an existing outline; pass an empty list to remove it.
   *
   * @maxItems 200
   */
  sections: {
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
       * True when the outline was stored and the note re-indexed; false on an auth/scope/lookup error.
       */
      ok: boolean;
      /**
       * The vault that holds the note (after defaulting).
       */
      vault?: string;
      /**
       * Vault-relative path of the outlined note.
       */
      path?: string;
      /**
       * Number of sections entries placed in the note text.
       */
      placed?: number;
      /**
       * Titles of entries whose startsWith text was not found after the previous entry.
       */
      notPlaced?: string[];
      /**
       * Number of search chunks the note now has.
       */
      chunks?: number;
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
      /**
       * Human-readable failure reason when ok is false.
       */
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
