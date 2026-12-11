/** Splits `{@link}` text the way JSDoc does: first `|` wins, else first whitespace */
export function splitLinkText(text: string): { target: string; label: string } {
  const trimmed = text.trim();
  let splitIndex = trimmed.indexOf("|");
  if (splitIndex === -1) splitIndex = trimmed.search(/\s/);
  if (splitIndex === -1) return { target: trimmed, label: trimmed };

  const target = trimmed.slice(0, splitIndex).trim();
  // Normalize newlines in the label to a single space
  const label = trimmed
    .slice(splitIndex + 1)
    .replace(/\s+/g, " ")
    .trim();
  return { target, label: label || target };
}
