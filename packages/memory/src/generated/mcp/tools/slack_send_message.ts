export interface Input {
  /**
   * For a thread reply, use its parent message timestamp from a direct Slack connection in the selected conversation.
   */
  threadTs?: string;
  /**
   * Optional compatibility field. Omit when the person asked to send the message. Set false to decline sending.
   */
  confirmed?: boolean;
  /**
   * Required stable key for this intended message. Reuse it only when retrying the same send after a lost response.
   */
  idempotencyKey: string;
  /**
   * A Slack connectionId from list_service_connections, with actionsEnabled true.
   */
  connectionId: string;
  /**
   * Slack channel ID to send to, e.g. "C1234567890". Get this from the connection's own read tools, not guessed.
   */
  channel: string;
  /**
   * Message text to send. Format individual mentions as <@USER_ID> using verified Slack user IDs from this workspace.
   */
  text: string;
}

export type Output =
  | {
      ok: boolean;
      result?: unknown;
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
