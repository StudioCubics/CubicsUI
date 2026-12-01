import { linkTransformer } from "../transformers/jsdoc/linkTransformer.js";
import { autoSandcubeTransformer } from "../transformers/mdx/autoSandcubeTransformer.js";
import { autoTypeDefTransformer } from "../transformers/mdx/autoTypeDefTransformer.js";
import type { JSDocTagTransformer, MDXTagTransformer } from "../types.js";

export interface KnownJSDocTag {
  name: string;
  transformer: JSDocTagTransformer;
}
export interface KnownMDXTag {
  name: string;
  transformer: MDXTagTransformer;
}

/**
 * Registry of transformable custom MDX tags.
 */
export const KNOWN_TAGS: KnownMDXTag[] = [
  {
    name: "auto-type-def",
    transformer: autoTypeDefTransformer,
  },
  {
    name: "auto-sandcube",
    transformer: autoSandcubeTransformer,
  },
  // TODO add auto-function-def that defines the functions footprint in a codeblock
];

export const KNOWN_JSDOC_TAGS: KnownJSDocTag[] = [
  {
    name: "link",
    transformer: linkTransformer,
  },
  // TODO add callout for @warning tag
];
