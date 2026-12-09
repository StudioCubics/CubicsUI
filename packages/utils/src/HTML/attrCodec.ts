import type { AttributeValue } from "@cubicsui/types";

/** Options shared by `stringify` and `parse`. */
interface AttrOptions {
  /**
   * - `"html"` (default): `key="value" key2="2"`
   * - `"jsx"`: `key="value" key2={2}`
   */
  syntax?: "html" | "jsx";
  /**
   * How booleans are represented.
   * - `"attribute"` (default): html `key3` / false omitted, jsx `key3` / `key4={false}`
   * - `"string"`: html `key3="true" key4="false"`, jsx `key3={true} key4={false}`
   */
  booleans?: "attribute" | "string";
}
/**
 * Stringifies: `{key:"value",key2:2,key3:true,key4:false}`
 *
 * Default output: `key="value" key2="2" key3`
 *
 * JSX output: `key="value" key2={2} key3 key4={false}`
 */
function stringify(
  obj: Record<string, AttributeValue>,
  options: AttrOptions = {},
): string {
  const { syntax = "html", booleans = "attribute" } = options;
  const jsx = syntax === "jsx";

  return Object.entries(obj)
    .filter(([, v]) => v != null) // null/undefined: omit attribute
    .flatMap(([k, v]) => {
      if (typeof v === "boolean") {
        if (booleans === "string") {
          return jsx ? `${k}={${v}}` : `${k}="${v}"`;
        }
        if (v) return k; // true: bare attribute
        return jsx ? `${k}={false}` : []; // false: omitted in html
      }
      if (jsx && typeof v === "number") return `${k}={${v}}`;
      return `${k}="${String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`;
    })
    .join(" ");
}

/**
 * Parses: `key="value" key2="2" key3`
 *
 * Default output: `{ key: "value", key2: "2", key3: true }`
 *
 * JSX input `key2={2} key4={false}` gives `{ key2: 2, key4: false }`
 */
function parse<
  T extends Record<string, AttributeValue> = Record<string, AttributeValue>,
>(attrString: string, options: AttrOptions = {}): T {
  const { syntax = "html", booleans = "attribute" } = options;
  const attrs: Record<string, AttributeValue> = {};

  // key="value", bare key, and in jsx also key={value}
  const attrRegex =
    syntax === "jsx"
      ? /([\w-]+)(?:="([^"]*)"|=\{([^}]*)\})?/g
      : /([\w-]+)(?:="([^"]*)")?/g;

  let match: RegExpExecArray | null = attrRegex.exec(attrString);
  while (match !== null) {
    const [, key, quoted, braced] = match;
    if (key) {
      if (braced !== undefined) {
        const raw = braced.trim();
        attrs[key] =
          raw === "true"
            ? true
            : raw === "false"
              ? false
              : raw !== "" && !Number.isNaN(Number(raw))
                ? Number(raw)
                : raw;
      } else if (quoted === undefined) {
        attrs[key] = true; // bare attribute
      } else {
        const str = quoted.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
        attrs[key] =
          booleans === "string" && (str === "true" || str === "false")
            ? str === "true"
            : str;
      }
    }
    match = attrRegex.exec(attrString);
  }
  return attrs as T;
}

/**
 * Converts HTML/JSX attributes to and from objects.
 * - `stringify(obj, options?)`: `{key:"value",key3:true}` -> `key="value" key3`
 * - `parse(str, options?)`: `key="value" key3` -> `{key:"value",key3:true}`
 *
 * `options.syntax` selects `"html"` or `"jsx"`, `options.booleans` selects
 * how booleans are rendered/parsed (`"attribute"` or `"string"`).
 */
export const attrCodec: {
  parse: typeof parse;
  stringify: typeof stringify;
} = { parse, stringify };
