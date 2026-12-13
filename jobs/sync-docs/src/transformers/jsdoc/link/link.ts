import type { JSDocTagTransformer } from "../../transformers.types.js";
import { RE_PROTOCOL } from "../../transformers.utils.js";
import { resolveSymbolToDocsUrl, splitLinkText } from "./link.utils.js";

/**
 * Transforms a `{@link Target label}` tag to a markdown link.
 * Links to the docs page of the target if it resolves to an exported symbol,
 * otherwise falls back to an in-page anchor `#target`.
 */
export const linkTransformer: JSDocTagTransformer = (text, context) => {
  const { target, label } = splitLinkText(text);
  if (RE_PROTOCOL.test(target)) return ` [${label}](${target})`;
  const url = resolveSymbolToDocsUrl(target, context);
  return url ? ` [${label}](${url})` : ` [${label}](#${target.toLowerCase()})`;
};
