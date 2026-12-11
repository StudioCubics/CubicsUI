import { jsdocTagRegex } from "../../constants/global.js";
import { KNOWN_JSDOC_TAGS } from "../../constants/knownTags.js";
import type { Context } from "../../types.js";

export function transformKnownJSDocTags(
  content: string,
  context: Context,
): string {
  if (KNOWN_JSDOC_TAGS.length === 0) return content;

  return (
    content
      // Collapse newline immediately before a {@tag} so table rows stay on one line
      .replace(/\n(\{@\w+\s+[^}]+\})/g, " $1")
      .replace(
        jsdocTagRegex,
        (
          original,
          inlineTag: string | undefined,
          inlineTarget: string | undefined,
          bareTag: string | undefined,
          bareTarget: string | undefined,
        ) => {
          const tagName = inlineTag ?? bareTag;
          const text = (inlineTarget ?? bareTarget)?.trim();
          if (!tagName || !text) return original;

          const knownTag = KNOWN_JSDOC_TAGS.find((t) => t.name === tagName);
          if (!knownTag) return original;

          return knownTag.transformer(text, context);
        },
      )
  );
}