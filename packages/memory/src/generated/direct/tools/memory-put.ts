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
   * Vault to write to. Optional; defaults to the session active vault, then the first vault the caller is entitled to. Pick the vault whose job matches the content; use prepare-memory-write for the live vault contract or list-vaults for vault inventory rather than defaulting blindly — e.g. a lesson learned goes in Knowledge, the raw source it came from goes in Library, a broken feature goes in Issues, a named real-world initiative goes in Projects. Research People/Organizations and CRM People/Organizations require their specialized tools and are always rejected here. For Deals, Projects, Tasks, or Communication records, first use prepare-memory-write then memory-capture so relationships and approval state are validated.
   */
  vault?: string;
  /**
   * Vault-relative note path to create or overwrite, e.g. projects/q3-plan. Writing an existing path replaces it. Required unless shareId is given.
   */
  path?: string;
  /**
   * Edit a note someone individually shared with you and you accepted (accept-share), by its shareId, instead of vault+path. Requires the share to grant edit permission, and baseRevision is mandatory (get the current revision first) since you are editing alongside the owner and possibly others.
   */
  shareId?: string;
  /**
   * Optional human-readable title; defaults are derived from the path when omitted.
   */
  title?: string;
  /**
   * The complete note body to store and index. Content is replace-all: for an edit, first read the current note, merge the requested change into its full body, and never pass only the changed fragment. Must be non-empty.
   */
  content: string;
  /**
   * Obsidian note primitives plus vault-specific template fields. On edits, supplied fields patch the stored props instead of replacing the whole object; pass an empty array to deliberately clear a link list. Type/domain/folder also steer routing when no vault is given.
   */
  props?: {
    /**
     * Status enum value from the target vault contract.
     */
    status?: string;
    /**
     * Short retrieval-ready description.
     */
    summary?: string;
    /**
     * AI-generated keyword tags, not vault names.
     */
    tags?: string[];
    /**
     * Recall boost for important notes.
     */
    pinned?: boolean;
    /**
     * ISO-8601 deadline after which this note may be deleted. Set when a delete-N tag is applied; the tag alone is never the deadline.
     */
    delete_after?: string;
    /**
     * Attribution kind: user, person, url, file, channel, thread, or note.
     */
    source_type?: string;
    /**
     * Attribution reference (URL, path, channel, thread, or source note).
     */
    source_ref?: string;
    /**
     * Same-vault links (wiki [[ ]] targets).
     */
    related?: string[];
    /**
     * Cross-vault references in "Vault Name::relative/path.md" form.
     */
    related_vault_notes?: string[];
    /**
     * Whether Smart RAG should index the note.
     */
    embed?: boolean;
    /**
     * Embedding priority.
     */
    embed_priority?: "low" | "normal" | "high";
    /**
     * Optional retrieval-specific summary.
     */
    embedding_summary?: string;
    /**
     * Note type from the target vault contract (also used to route the note).
     */
    type?: string;
    /**
     * Domain folder for Library/Knowledge (AI, SEO, Copywriting & Ads, Business, Spirituality).
     */
    domain?: string;
    /**
     * Explicit sub-folder within the vault; overrides routing-derived folder.
     */
    folder?: string;
    /**
     * Skills only: one or more Obsidian/internal paths under scripts/.
     */
    script_links?: string[];
    /**
     * Skills only: optional Obsidian/internal paths under references/.
     */
    reference_links?: string[];
    /**
     * Skills only: optional Obsidian/internal paths under templates/.
     */
    template_links?: string[];
    /**
     * Channel messages only: the path of the top-level message this is a reply to. Absent on top-level messages.
     */
    parentMessageId?: string;
    [k: string]: unknown;
  };
  /**
   * Revision from the current note read or prior successful write. Pass it with the complete merged body when editing: a mismatch rejects the write and returns the current note for reconciliation. Never replay the stale body unchanged. Required for edits through shareId; omission on owned notes permits last-write-wins.
   */
  baseRevision?: number;
  /**
   * One-line meaning for any tag in props.tags that is new to the account, keyed by tag. Tags resolve against the account's existing vocabulary; new tags require a one-line description.
   */
  tagDescriptions?: {
    [k: string]: string;
  };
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
       * True when the note was stored; false on auth/scope error, empty content, or a revision conflict.
       */
      ok: boolean;
      /**
       * The stored note metadata. Present when ok is true.
       */
      note?: {
        /**
         * Vault-relative path the note was stored at.
         */
        path: string;
        /**
         * Stored note title.
         */
        title: string;
        /**
         * ISO-8601 timestamp of the write.
         */
        updatedAt: string;
        /**
         * New revision number after this write. Pass this as baseRevision on the next edit.
         */
        revision: number;
      };
      /**
       * Number of search chunks indexed for the content (0 if embedding failed but the note still saved).
       */
      indexed?: number;
      /**
       * True when baseRevision did not match the current revision: someone else changed the note first. No write happened.
       */
      conflict?: boolean;
      /**
       * Present only when conflict is true: the note as it stands now, so the caller can reconcile and retry without another round trip.
       */
      current?: {
        /**
         * The note as it currently stands (so a re-read is unnecessary).
         */
        content: string;
        /**
         * Current revision. Use this as the new baseRevision after reconciling.
         */
        revision: number;
        /**
         * Identity that made the conflicting write.
         */
        updatedBy: string | null;
        /**
         * When the conflicting write happened.
         */
        updatedAt: string;
      };
      /**
       * Machine-readable denial code when ok is false: quota_exceeded, free_cost_cap, or revision_conflict.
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
