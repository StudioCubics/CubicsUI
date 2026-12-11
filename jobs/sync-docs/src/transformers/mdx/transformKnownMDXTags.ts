import { attrCodec } from "@cubicsui/utils";
import { KNOWN_TAGS } from "../../constants/knownTags.js";
import type { Context } from "../../types.js";
import { getMDXCommentRanges } from "../../utils/getMDXCommentRanges.js";

export function transformKnownMDXTags(
  mdxContent: string,
  mdxPath: string,
  context: Context,
): string {
  let result = mdxContent;

  for (const tag of KNOWN_TAGS) {
    /**
     * Matches:
     * <auto-type-def ... />
     */
    const regex = new RegExp(`<${tag.name}\\s+([^>]*?)\\s*\\/?>`, "g");

    // Recompute per tag, because earlier replacements shift the offsets
    const commentRanges = getMDXCommentRanges(result);

    result = result.replace(
      regex,
      (match: string, attrString: string, offset: number) => {
        // Leave tags inside comments untouched
        const inComment = commentRanges.some(
          ([start, end]) => offset >= start && offset < end,
        );
        if (inComment) return match;

        const attrs = attrCodec.parse(attrString);

        return tag.transformer(attrs, mdxPath, context);
      },
    );
  }

  return result;
}
