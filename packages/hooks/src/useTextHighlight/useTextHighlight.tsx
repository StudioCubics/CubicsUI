"use client";

import { type DependencyList, type RefObject, useEffect } from "react";
import type { UseTextHighlightOptions } from "./useTextHighlight.types";

/** Highlights the query text on the container
 * @param {RefObject<HTMLElement | null>} containerRef  - The RefObject of the container
 * @param {string} query - The text to highlight
 * @param {DependencyList | undefined} deps - Extra dependencies that re-run the highlight
 * @param {UseTextHighlightOptions | undefined} options - Optional options to pass the highlightName
 */
export function useTextHighlight(
  containerRef: RefObject<HTMLElement | null>,
  query: string,
  deps: DependencyList = [],
  options: UseTextHighlightOptions = {},
): void {
  const { highlightName = "text-highlight" } = options;

  useEffect(() => {
    if (!CSS.highlights) return;
    CSS.highlights.delete(highlightName);

    const trimmedQuery = query.trim().toLowerCase();
    if (!trimmedQuery || !containerRef.current) return;

    const treeWalker = document.createTreeWalker(
      containerRef.current,
      NodeFilter.SHOW_TEXT,
    );

    const ranges: Range[] = [];
    let currentNode = treeWalker.nextNode();

    while (currentNode) {
      const text = currentNode.textContent?.toLowerCase() ?? "";
      let startPos = 0;
      let index = text.indexOf(trimmedQuery, startPos);

      while (index !== -1) {
        const range = new Range();
        range.setStart(currentNode, index);
        range.setEnd(currentNode, index + trimmedQuery.length);
        ranges.push(range);

        startPos = index + trimmedQuery.length;
        index = text.indexOf(trimmedQuery, startPos);
      }

      currentNode = treeWalker.nextNode();
    }

    if (ranges.length > 0) {
      const highlight = new Highlight(...ranges);
      CSS.highlights.set(highlightName, highlight);
    }

    return () => {
      CSS.highlights.delete(highlightName);
    };
  }, [containerRef, query, highlightName, ...deps]);
}
