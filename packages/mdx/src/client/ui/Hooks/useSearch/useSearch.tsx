"use client";

import { load, type SearchParams, search } from "@orama/orama";
import { useCallback, useEffect, useRef, useState } from "react";
import { createSearch } from "../../../../shared/search/search";
import type {
  SearchDB,
  SearchDocument,
  SearchResult,
} from "../../../../shared/search/search.types";
import type { UseSearchProps, UseSearchReturn } from "./useSearch.types";

export function useSearch(props: UseSearchProps): UseSearchReturn {
  const {
    indexUrl = "/api/search",
    embedQuery,
    limit = 10,
    debounceMs = 200,
  } = props;

  const dbRef = useRef<SearchDB | null>(null);
  const hasVectors = useRef(false); // true only if the built index contains embeddings
  const requestId = useRef(0); // drops results of outdated queries
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined); // pending debounce timer
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult | null>(null);
  const loadPromise = useRef<Promise<SearchDB> | null>(null); // single in-flight/finished load

  // Starts the index download once, safe to call any number of times
  const preload = useCallback(() => {
    loadPromise.current ??= (async () => {
      const data = await (await fetch(indexUrl)).json();
      // Decide from the index itself, not from embedQuery
      const v = "embedding" in (data.index?.vectorIndexes ?? {});
      const db = createSearch(v);
      load(db, data);
      hasVectors.current = v;
      dbRef.current = db;
      setReady(true);
      return db;
    })().catch((e) => {
      loadPromise.current = null; // allow a retry on the next call
      throw e;
    });
    return loadPromise.current;
  }, [indexUrl]);

  const query = useCallback(
    (term: string) => {
      const id = ++requestId.current; // invalidate in-flight queries immediately
      clearTimeout(timer.current);

      if (!term.trim()) {
        setResults(null);
        setLoading(false);
        return;
      }
      setLoading(true); // show the spinner right away, before the debounce fires

      timer.current = setTimeout(async () => {
        let db: SearchDB;
        try {
          db = await preload(); // resolves instantly once loaded
        } catch (error) {
          console.error(error);
          if (id === requestId.current) setLoading(false);
          return;
        }
        if (id !== requestId.current) return; // a newer keystroke arrived while loading

        let vector: number[] | undefined;
        if (embedQuery) {
          try {
            vector = await embedQuery(term);
          } catch {
            // Fall back to full-text below
          }
        }
        if (id !== requestId.current) return; // a newer keystroke arrived while embedding

        const baseOptions: SearchParams<SearchDB, SearchDocument> = {
          term,
          properties: ["title", "heading", "content"],
          boost: { title: 3, heading: 2 },
          limit,
        };
        try {
          let res: SearchResult;
          try {
            res = vector
              ? await search(db, {
                  ...baseOptions,
                  term,
                  mode: "hybrid",
                  vector: { value: vector, property: "embedding" },
                  similarity: 0.6,
                })
              : await search(db, baseOptions);
          } catch (error) {
            console.error(error);
            res = await search(db, baseOptions);
          }
          if (id !== requestId.current) return;
          setResults(res);
        } catch (error) {
          console.error(error);
        } finally {
          if (id === requestId.current) setLoading(false);
        }
      }, debounceMs);
    },
    [embedQuery, limit, debounceMs, preload],
  );
  // Clear the pending timer and invalidate in-flight queries on unmount
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      requestId.current++;
    },
    [],
  );

  return { query, preload, results, ready, loading };
}
