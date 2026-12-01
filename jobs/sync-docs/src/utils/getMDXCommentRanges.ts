/**
 * Returns [start, end) ranges of MDX comments `{/* ... *\/}` and HTML comments `<!-- ... -->`.
 */
export function getMDXCommentRanges(content: string): Array<[number, number]> {
  const ranges: Array<[number, number]> = [];
  const commentRegex = /\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->/g;

  for (const match of content.matchAll(commentRegex)) {
    ranges.push([match.index, match.index + match[0].length]);
  }

  return ranges;
}
