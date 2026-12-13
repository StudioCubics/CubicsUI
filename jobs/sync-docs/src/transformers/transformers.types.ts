import type { AttributeValue } from "@cubicsui/types";
import type { Context } from "../types.js";

/** Receives the raw text after the tag name, each tag parses it with its own JSDoc rules */
export type JSDocTagTransformer = (text: string, context: Context) => string;

/** Transforms MDX tag to what you want*/
export type MDXTagTransformer = (
  attrs: Record<string, AttributeValue>,
  mdxPath: string,
  context: Context,
) => string;

export interface KnownJSDocTag {
  name: string;
  transformer: JSDocTagTransformer;
}
export interface KnownMDXTag {
  name: string;
  transformer: MDXTagTransformer;
}
