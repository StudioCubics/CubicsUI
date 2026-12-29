import { parseFence } from "@cubicsui/utils";
import { ts } from "ts-morph";

/** Matches every pipe character (`|`). */
export const RE_PIPE = /\|/g;

/** Matches fenced code blocks delimited by triple backticks, including their contents. */
export const RE_FENCE = /```[\s\S]*?```/g;

/** Matches line breaks, both Unix (`\n`) and Windows (`\r\n`). */
export const RE_NEWLINE = /\r?\n/g;

/** Matches runs of one or more whitespace characters. */
export const RE_WHITESPACE = /\s+/g;

/** Matches the leading whitespace, optional `*`, and optional single space of a JSDoc line. */
export const RE_JS_TAG_LINE = /^\s*\*?\s?/;

/** Matches a leading `@` at the start of a string. */
export const RE_AT_TAG = /^@/;

/** Matches either `{@tag target label}` (groups 1-2) or bare `@tag target label` to end of line (groups 3-4), a bare target can contain inline `{...}` groups */
export const RE_JS_DOC_TAG =
  /\{@(\w+)\s+([^}]+)\}|(?<![\w{])@(\w+)[ \t]+((?:[^\n{}]|\{[^}\n]*\})+)/g;

/** Matches a leading `export` keyword followed by whitespace. */
export const RE_LEADING_EXPORT = /^export\s+/;

/** Matches generic type argument lists (e.g. `<T, U>`). */
export const RE_GENERIC_TYPE = /<[^>]*>/g;

/** Matches a URL starting with a protocol, `https://`, `http://`, `ftp://` etc. */
export const RE_PROTOCOL = /^[a-z][a-z\d+.-]*:\/\//i;

/** Matches a `{@link target label}` wrapping the whole text, captures what's inside */
export const RE_INLINE_LINK = /^\{@link\s+([^}]*)\}$/;

/** Matches a JSDoc namepath such as `Foo`, `Foo.bar`, `Foo#bar` or `Foo~bar` */
export const RE_NAMEPATH = /^[\w$.#~]+$/;

/** List of all utility types in typescript 7 */
export const TS_UTILITY_TYPES = new Set([
  "Omit",
  "Pick",
  "Partial",
  "Required",
  "Readonly",
  "Record",
  "Exclude",
  "Extract",
  "NonNullable",
  "Parameters",
  "ReturnType",
  "ConstructorParameters",
  "InstanceType",
  "ThisParameterType",
  "OmitThisParameter",
  "ThisType",
  "Awaited",
  "Uppercase",
  "Lowercase",
  "Capitalize",
  "Uncapitalize",
  "NoInfer",
]);

export const EMPTY_DEF = "-";
/** Wraps a string in single backticks to render it as inline code. */
export function wrapWithInlineCode(s: string): string {
  return `\`${s}\``;
}

/** Wraps a name in a `{@link}` tag with the name rendered as bold. */
export function wrapWithLinkTag(
  link: string,
  type: "bold" | "code" | "plain" | "italic" = "bold",
): string {
  const wrapper = type === "bold" ? wrapWithBold : wrapWithInlineCode;
  return `{@link ${link} ${wrapper(link)}}`;
}

/** Wraps a string in `**` to render it as bold. */
export function wrapWithBold(s: string): string {
  return `**${s}**`;
}
/** Wraps content in a `<CodeBlock>` component with line numbers disabled. */
export function wrapWithCodeBlock(inner: string): string {
  return `<CodeBlock disableLineNumbers>${inner}</CodeBlock>`;
}

/** Create a block of lines */
export function block(lines: (string | false | undefined | null)[]): string {
  return lines.filter(Boolean).join("\n");
}

/** Extracts jsdocs tags and their text in and returns and object */
export function extractJsDocTags(symbol: ts.Symbol): Record<string, string> {
  const tags: Record<string, string> = {};
  for (const tag of symbol.getJsDocTags()) {
    tags[tag.name] = tag.text ? ts.displayPartsToString(tag.text).trim() : "";
  }
  return tags;
}

/** Escape JSX-significant chars and swap newlines for <br/> so that it can render inside a table */
export function fenceToCodeblock(fence: string): string {
  const { lang, code } = parseFence(fence);
  const escaped = code
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${")
    .replace(/\r?\n/g, "\\n");
  const className = lang ? ` className="language-${lang}"` : "";
  return wrapWithCodeBlock(`<code${className}>{\`${escaped}\`}</code>`);
}

/**
 * Returns [start, end) ranges of MDX comments `{/* ... *\/}`, HTML comments `<!-- ... -->`
 * and fenced code blocks, the parts of an mdx file transformers should not touch.
 */
export function getIgnoredRanges(content: string): Array<[number, number]> {
  const ranges: Array<[number, number]> = [];
  const commentRegex = /\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->|```[\s\S]*?```/g;

  for (const match of content.matchAll(commentRegex)) {
    ranges.push([match.index, match.index + match[0].length]);
  }

  return ranges;
}

/** Applies `fn` only to the parts of `content` outside the ignored ranges, those are kept as is */
export function mapOutsideIgnored(
  content: string,
  fn: (segment: string) => string,
): string {
  let result = "";
  let last = 0;
  for (const [start, end] of getIgnoredRanges(content)) {
    result += fn(content.slice(last, start)) + content.slice(start, end);
    last = end;
  }
  return result + fn(content.slice(last));
} /** Matches a `key: value` or `key=value` line, ignoring leading comment characters. Captures the key and the value */
export const META_LINE_RE = /^\s*(?:[^\w\s]+\s*)?([\w.-]+)\s*[:=]\s*(.*?)\s*$/;
/** Matches a value wrapped in matching single or double quotes. Captures the quote and the inner text */
export const WRAP_QUOTES_RE = /^(["'])(.*)\1$/;
