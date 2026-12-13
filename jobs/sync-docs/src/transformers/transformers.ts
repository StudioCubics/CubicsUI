import { attrCodec } from "@cubicsui/utils";
import type { Context } from "../types.js";
import { linkTransformer } from "./jsdoc/link/link.js";
import { seeTransformer } from "./jsdoc/see/see.js";
import { autoSandcubeTransformer } from "./mdx/autoSandcube/autoSandcube.js";
import { autoTypeDefTransformer } from "./mdx/autoTypeDef/autoTypeDef.js";
import type { KnownJSDocTag, KnownMDXTag } from "./transformers.types.js";
import { mapOutsideIgnored, RE_JS_DOC_TAG } from "./transformers.utils.js";

/** Transforms any `<key/>` tags to its transformer functions result */
export function transformKnownMDXTags(
  mdxContent: string,
  mdxPath: string,
  context: Context,
): string {
  return mapOutsideIgnored(mdxContent, (segment) => {
    let result = segment;

    for (const tag of KNOWN_TAGS) {
      /**
       * Matches:
       * <auto-type-def ... />
       */
      const regex = new RegExp(`<${tag.name}\\s+([^>]*?)\\s*\\/?>`, "g");

      result = result.replace(regex, (_, attrString: string) =>
        tag.transformer(attrCodec.parse(attrString), mdxPath, context),
      );
    }

    return result;
  });
}

/** Transforms any `{@key Value}` `@key Value` tags to its transformer functions result */
export function transformKnownJSDocTags(
  content: string,
  context: Context,
): string {
  return mapOutsideIgnored(content, (segment) =>
    segment
      // Collapse newline immediately before a {@tag} so table rows stay on one line
      .replace(/\n(\{@\w+\s+[^}]+\})/g, " $1")
      .replace(
        RE_JS_DOC_TAG,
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
          if (!knownTag) {
            // Unknown bare tag: keep it, but still render inline tags inside its text
            return bareTarget
              ? original.slice(0, -bareTarget.length) +
                  transformKnownJSDocTags(bareTarget, context)
              : original;
          }
          return knownTag.transformer(text, context);
        },
      ),
  );
}

/** Registry of transformable custom MDX tags */
const KNOWN_TAGS: KnownMDXTag[] = [
  {
    name: "auto-type-def",
    transformer: autoTypeDefTransformer,
  },
  {
    name: "auto-sandcube",
    transformer: autoSandcubeTransformer,
  },
];

/** Registry of transformable custom JSDOC tags */
const KNOWN_JSDOC_TAGS: KnownJSDocTag[] = [
  {
    name: "link",
    transformer: linkTransformer,
  },
  {
    name: "see",
    transformer: seeTransformer,
  },
  // TODO add callout for @warning tag
];
