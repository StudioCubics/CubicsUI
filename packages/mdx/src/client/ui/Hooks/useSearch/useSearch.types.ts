import type { SearchDB, SearchResult } from "../../../../shared";

export interface SearchPhaseStatus {
  /** The query is being embedded (only when `embedQuery` is provided) */
  embedding: boolean;
  /** Orama is running the search */
  searching: boolean;
  /** Waiting out the debounce delay after a keystroke */
  debouncing: boolean;

  /** Index JSON is downloading and being loaded into Orama */
  index: "idle" | "loading" | "ready" | "error";
}
export interface SearchStatus extends SearchPhaseStatus {}
export interface SearchError {
  /** Phase that failed */
  phase: keyof SearchPhaseStatus;
  /** The thrown value, normalized to an Error */
  error: Error;
}
export interface UseSearchProps {
  /** Route that serves the index built by `getSearchIndex` */
  indexUrl: string;
  /** Embeds the query with the SAME model used at build time.
   * Providing it means the index was built with vectors and enables hybrid search.
   * If it throws (e.g. model still loading), search falls back to full-text. */
  embedQuery?: (text: string) => Promise<number[] | undefined>;
  /** Delay in ms after the last keystroke before the search runs.
   * Avoids embedding the query on every keystroke.
   * @default 200 */
  debounceMs?: number;
  /** Maximum number of hits returned per query.
   * @default 10 */
  limit?: number;
}

export interface UseSearchReturn {
  query: (term: string) => void;
  preload: () => Promise<SearchDB>;
  results: SearchResult | null;
  loading: boolean;
  status: SearchStatus;
  error: SearchError | null;
}
