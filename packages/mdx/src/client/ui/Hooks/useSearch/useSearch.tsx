"use client";

import { load, type SearchParams, search } from "@orama/orama";
import { useCallback, useEffect, useRef, useState } from "react";
import { createSearch } from "../../../../shared/search/search";
import type {
  SearchDB,
  SearchDocument,
  SearchResult,
} from "../../../../shared/search/search.types";
import type {
  SearchError,
  SearchStatus,
  UseSearchProps,
  UseSearchReturn,
} from "./useSearch.types";

// Normalizes anything thrown into an Error
const toError = (e: unknown) => (e instanceof Error ? e : new Error(String(e)));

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
  const [status, setStatus] = useState<SearchStatus>({
    index: "idle",
    embedding: false,
    searching: false,
    debouncing: false,
  });
  const [error, setError] = useState<SearchError | null>(null);
  const [results, setResults] = useState<SearchResult | null>(null);
  const loadPromise = useRef<Promise<SearchDB> | null>(null); // single in-flight/finished load

  // Starts the index download once, safe to call any number of times
  const preload = useCallback(() => {
    if (loadPromise.current) return loadPromise.current;
    loadPromise.current = (async () => {
      setStatus((s) => ({ ...s, index: "loading" }));
      const res = await fetch(indexUrl);
      if (!res.ok) throw new Error(`Index request failed: ${res.status}`); // fetch doesn't throw on 404/500
      const data = await res.json();
      // Decide from the index itself, not from embedQuery
      const v = "embedding" in (data.index?.vectorIndexes ?? {});
      const db = createSearch(v);
      load(db, data);
      hasVectors.current = v;
      dbRef.current = db;
      setStatus((s) => ({ ...s, index: "ready" }));
      setError((e) => (e?.phase === "index" ? null : e)); // clear a previous index error after a retry
      return db;
    })().catch((e) => {
      loadPromise.current = null; // allow a retry on the next call
      setStatus((s) => ({ ...s, index: "error" }));
      setError({ phase: "index", error: toError(e) });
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
        setError((e) => (e?.phase === "index" ? e : null)); // keep a failed index visible
        setStatus((s) => ({
          ...s,
          debouncing: false,
          embedding: false,
          searching: false,
        }));
        return;
      }
      // show the spinner right away, before the debounce fires
      setError((e) => (e?.phase === "index" ? e : null)); // new query clears query-level errors
      setStatus((s) => ({
        ...s,
        debouncing: true,
        embedding: false,
        searching: false,
      }));

      timer.current = setTimeout(async () => {
        setStatus((s) => ({ ...s, debouncing: false }));

        let db: SearchDB;
        try {
          db = await preload(); // resolves instantly once loaded, sets the index error itself
        } catch {
          return;
        }
        if (id !== requestId.current) return; // a newer keystroke arrived while loading

        let vector: number[] | undefined;
        if (embedQuery) {
          setStatus((s) => ({ ...s, embedding: true }));
          try {
            vector = await embedQuery(term);
          } catch (e) {
            // Fall back to full-text below, but surface it
            if (id === requestId.current) {
              setError({ phase: "embedding", error: toError(e) });
            }
          }
          if (id !== requestId.current) return; // a newer keystroke arrived while embedding
          setStatus((s) => ({ ...s, embedding: false }));
        }

        const baseOptions: SearchParams<SearchDB, SearchDocument> = {
          term,
          properties: ["title", "heading", "content"],
          boost: { title: 3, heading: 2 },
          limit,
        };
        setStatus((s) => ({ ...s, searching: true }));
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
          } catch (e) {
            // Hybrid failed, retry full-text only
            console.error(e);
            res = await search(db, baseOptions);
          }
          if (id !== requestId.current) return;
          setResults(res);
        } catch (e) {
          if (id === requestId.current) {
            setError({ phase: "searching", error: toError(e) });
          }
        } finally {
          if (id === requestId.current) {
            setStatus((s) => ({ ...s, searching: false }));
          }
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

  const loading =
    status.index === "loading" ||
    status.debouncing ||
    status.embedding ||
    status.searching;

  return {
    query,
    preload,
    results,
    status,
    error,
    loading,
  };
}
