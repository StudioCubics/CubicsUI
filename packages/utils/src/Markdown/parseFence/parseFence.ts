/** Split a fenced block into its info string lang and body. */
export function parseFence(fence: string): { lang: string; code: string } {
  const openMatch = /^```([^\n]*)\n?/.exec(fence);
  const info = openMatch?.[1]?.trim() ?? "";
  // The language is the first token of the info string; the rest is meta.
  const lang = info.split(/\s+/)[0] ?? "";
  const code = fence
    .replace(/^```[^\n]*\n?/, "") // strip opening fence
    .replace(/\n?```\s*$/, ""); // strip closing fence
  return { lang, code };
}
