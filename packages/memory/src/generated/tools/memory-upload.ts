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
   * Vault to upload into. Optional; defaults to the session active vault, then the first vault the caller is entitled to.
   */
  vault?: string;
  /**
   * Vault-relative path to store the document at, e.g. docs/handbook. Writing an existing path replaces it.
   */
  path: string;
  /**
   * Full text content of the file/document to store and index. Must be non-empty.
   */
  content: string;
  /**
   * Optional human-readable title; defaults to the path when omitted.
   */
  title?: string;
  /**
   * Optional origin tag recorded with the note (e.g. a filename or URL); defaults to "upload".
   */
  source?: string;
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

export interface Output {
  /**
   * True when the document was stored and indexed; false on auth/scope error.
   */
  ok: boolean;
  /**
   * Vault-relative path the document was stored at.
   */
  path?: string;
  /**
   * Number of search chunks indexed for the content.
   */
  indexed?: number;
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
