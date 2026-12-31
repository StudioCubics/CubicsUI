import { getAnsiAwareWidth } from "./getAnsiAwareWidth.js";

/**
 * Returns the longest prefix that fits within a column limit,
 * without splitting grapheme clusters.
 *
 * @param str - Plain text; strip ANSI codes first.
 * @param maxCols - Maximum columns.
 * @returns The sliced prefix.
 */
export function slicePlainByWidth(str: string, maxCols: number): string {
  const segmenter = new Intl.Segmenter();
  let width = 0;
  let result = "";
  for (const { segment } of segmenter.segment(str)) {
    const segWidth = getAnsiAwareWidth(segment);
    if (width + segWidth > maxCols) break;
    result += segment;
    width += segWidth;
  }
  return result;
}
