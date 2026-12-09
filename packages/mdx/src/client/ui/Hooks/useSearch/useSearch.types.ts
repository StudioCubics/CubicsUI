import type { SearchDB, SearchResult } from "../../../../shared";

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
  ready: boolean;
  loading: boolean;
}
