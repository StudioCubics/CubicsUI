/**
 * Matches segments enclosed in double curly braces that should be preserved.
 */
const PRESERVED_RE = /\{\{(.+?)\}\}/g;

/**
 * Matches escaped separators (underscore, hyphen, or whitespace).
 */
const ESCAPED_SEP_RE = /\\([_\-\s])/g;

/**
 * Preserves marked segments and escaped separators while applying a transformation.
 *
 * @param str - Input string.
 * @param transform - Transformation function.
 * @example withPreserved("hello_{{prsvd}}", (s) => s.toUpperCase()) // "HELLO_prsvd"
 */
function withPreserved(str: string, transform: (s: string) => string): string {
  const preserved: string[] = [];

  // Stash {{...}} segments
  const stashed = str.replace(PRESERVED_RE, (_, inner: string) => {
    preserved.push(inner);
    return `\x00PRESERVED_${preserved.length - 1}\x00`;
  });

  // Stash escaped separators (\_  \-  \ )
  const escaped: string[] = [];
  const stashedEsc = stashed.replace(ESCAPED_SEP_RE, (_, char: string) => {
    escaped.push(char);
    return `\x00ESCAPED_${escaped.length - 1}\x00`;
  });

  let result = transform(stashedEsc);

  result = result.replace(
    // biome-ignore lint/suspicious/noControlCharactersInRegex: This is escaping null, so intentional
    /\x00ESCAPED_(\d+)\x00/g,
    (_, i: string) => escaped[parseInt(i, 10)],
  );

  result = result.replace(
    // biome-ignore lint/suspicious/noControlCharactersInRegex: This is escaping null, so intentional
    /\x00PRESERVED_(\d+)\x00/g,
    (_, i: string) => preserved[parseInt(i, 10)],
  );

  return result;
}

/**
 * Splits a string into normalized lowercase words.
 *
 * @param str - Input string.
 * @example toWords("helloWorld_example") // ["hello", "world", "example"]
 */
function toWords(str: string): string[] {
  return str
    .replace(/([a-z])([A-Z])/g, "$1 $2") // camelCase → camel Case
    .replace(/[_-]+/g, " ") // snake_case, kebab-case → spaces
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

/**
 * Converts a string to PascalCase.
 * Supports preserved segments ({{...}}).
 * @param str - Input string.
 * @example toCapitalCase("hello_world {{prsvd}}") // "HelloWorld prsvd"
 */
export function toCapitalCase(str: string | undefined): string {
  if (!str) return "";
  return withPreserved(str, (s) => {
    const words = toWords(s);
    return words.map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  });
}

/**
 * Converts a string to camelCase.
 * Supports preserved segments ({{...}}).
 * @param str - Input string.
 * @example toCamelCase("hello_world {{prsvd}}") // "helloWorld prsvd"
 */
export function toCamelCase(str: string | undefined): string {
  if (!str) return "";
  return withPreserved(str, (s) => {
    const words = toWords(s);
    return words
      .map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1)))
      .join("");
  });
}

/**
 * Converts a string to kebab-case.
 * Supports preserved segments ({{...}}) and escaped separators (\_, \-, \ ).
 * @param str - Input string.
 * @example toKebabCase("hello\\_world {{prsvd}}") // "hello_world-prsvd"
 */
export function toKebabCase(str: string | undefined): string {
  if (!str) return "";
  return withPreserved(str, (s) => toWords(s).join("-"));
}

/**
 * Converts a string to snake_case.
 * Supports preserved segments ({{...}}) and escaped separators (\_, \-, \ ).
 * @param str - Input string.
 * @example toSnakeCase("hello\\-world {{prsvd}}") // "hello-world_prsvd"
 */
export function toSnakeCase(str: string | undefined): string {
  if (!str) return "";
  return withPreserved(str, (s) => toWords(s).join("_"));
}

/**
 * Converts a string to CONSTANT_CASE.
 * Supports preserved segments ({{...}}) and escaped separators (\_, \-, \ ).
 * @param str - Input string.
 * @example toConstantCase("hello\\_world {{prsvd}}") // "HELLO_WORLD_prsvd"
 */
export function toConstantCase(str: string | undefined): string {
  if (!str) return "";
  return withPreserved(str, (s) => toWords(s).join("_").toUpperCase());
}

/**
 * Capitalizes each word and separates them with spaces.
 * Supports preserved segments ({{...}}) and escaped separators (\_, \-, \ ).
 * @param str - Input string.
 * @example toCapitalised("hello\\-world {{prsvd}}") // "Hello-world prsvd"
 */
export function toCapitalised(str: string | undefined): string {
  if (!str) return "";
  return withPreserved(str, (s) => {
    const words = toWords(s);
    if (words.length === 0) return "";
    return words.map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  });
}
