import type { JSDocTagTransformer } from "../../transformers.types.js";
import {
  RE_INLINE_LINK,
  RE_NAMEPATH,
  RE_PROTOCOL,
} from "../../transformers.utils.js";
import { linkTransformer } from "../link/link.js";

/**
 * Transforms `@see` following the JSDoc conventions: `@see Namepath`, `@see https://url`,
 * `@see {@link target|label}`. Anything else is kept as plain text.
 */
export const seeTransformer: JSDocTagTransformer = (text, context) => {
  // The bare tag match runs to the end of the line, inside a table row that includes the closing `|`
  const [, body = "", pipe] = /^(.*?)(\s*\|)?$/.exec(text) ?? [];
  // `{@link target label}` -> `target label`
  const inner = RE_INLINE_LINK.exec(body)?.[1];
  const linkable =
    inner !== undefined ||
    RE_NAMEPATH.test(body) ||
    (RE_PROTOCOL.test(body) && !/\s/.test(body));

  return `See${linkable ? linkTransformer(inner ?? body, context) : ` ${body}`}${pipe ? " |" : ""}`;
};
