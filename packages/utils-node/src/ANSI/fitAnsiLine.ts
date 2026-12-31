import { stripVTControlCharacters as stripAnsi } from "node:util";
import { getAnsiAwareWidth } from "./getAnsiAwareWidth.js";
import { slicePlainByWidth } from "./slicePlainByWidth.js";

/**
 * Fits a single line into a maximum number of terminal columns.
 * Lines that already fit are returned unchanged. Overflowing lines
 * lose their ANSI styling.
 *
 * @param {string} line - A line without newline characters.
 * @param {number} maxInnerWidth - Maximum columns available for content.
 * @param {"wrap"|"truncate"} mode - `"wrap"` to word-wrap, or `"truncate"` to cut and append `…`.
 * @returns The resulting lines.
 */
export function fitAnsiLine(
  line: string,
  maxInnerWidth: number,
  mode: "wrap" | "truncate",
): string[] {
  // 1. Check visual width instead of .length
  if (getAnsiAwareWidth(line) <= maxInnerWidth) return [line];

  const plain = stripAnsi(line);

  if (mode === "truncate") {
    return [
      maxInnerWidth > 1
        ? `${slicePlainByWidth(plain, maxInnerWidth - 1)}…`
        : "…",
    ];
  }

  // 2. Word-wrap using visual width
  const wrapped: string[] = [];
  let current: string | null = null;
  let currentWidth = 0;

  for (const word of plain.split(" ")) {
    const wordWidth = getAnsiAwareWidth(word);

    if (wordWidth > maxInnerWidth) {
      if (current) {
        wrapped.push(current);
        current = "";
        currentWidth = 0;
      }
      // Hard-break long words/URLs by visual columns
      current = null;
      let chunk = "";
      let chunkWidth = 0;
      const segmenter = new Intl.Segmenter();
      for (const { segment } of segmenter.segment(word)) {
        const segWidth = getAnsiAwareWidth(segment);
        if (chunkWidth + segWidth > maxInnerWidth && chunk) {
          wrapped.push(chunk);
          chunk = "";
          chunkWidth = 0;
        }
        chunk += segment;
        chunkWidth += segWidth;
      }
      if (chunk) {
        current = chunk;
        currentWidth = chunkWidth;
      }
    } else if (current === null) {
      current = word;
      currentWidth = wordWidth;
    } else if (currentWidth + 1 + wordWidth <= maxInnerWidth) {
      current += ` ${word}`;
      currentWidth += 1 + wordWidth;
    } else {
      wrapped.push(current);
      current = word;
      currentWidth = wordWidth;
    }
  }

  if (current !== null) wrapped.push(current);
  return wrapped;
}
