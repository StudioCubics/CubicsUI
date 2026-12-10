/**
 * Remove common leading indentation from every non-empty line of a multi-line string.
 */
export function dedentLines(content: string): string {
  const lines = content.replace(/^\n+|\s+$/g, "").split("\n");
  const indent = lines.find((l) => l.trim())?.match(/^\s*/)?.[0] ?? "";
  return lines
    .map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line))
    .join("\n");
}
