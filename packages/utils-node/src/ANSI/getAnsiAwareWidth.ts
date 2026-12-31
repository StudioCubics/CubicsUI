import { stripVTControlCharacters } from "node:util";

const WIDE =
  /^\p{RGI_Emoji}|[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE10-\uFE6F\uFF00-\uFF60\uFFE0-\uFFE6\u{20000}-\u{3FFFD}]/v;
/**
 * Calculates the number of terminal columns a string occupies,
 * ignoring ANSI codes. Wide characters and emoji count as 2.
 *
 * @param {string} str - Text to measure.
 * @returns The approximate column width.
 */
export function getAnsiAwareWidth(str: string): number {
  const segmenter = new Intl.Segmenter();
  const plain = stripVTControlCharacters(str);
  let width = 0;

  for (const { segment } of segmenter.segment(plain)) {
    // Match emojis, pictographs, and East Asian full-width characters
    if (WIDE.test(segment)) {
      width += 2;
    } else {
      width += 1;
    }
  }
  return width;
}
