import path from "node:path";
import { clamp } from "@cubicsui/utils";
import type { MDXTagTransformer } from "../../transformers.types.js";
import {
  buildPropsDisplay,
  getHeadingLevel,
  isAutoTypeDefAttrs,
} from "./autoTypeDef.utils.js";

export const autoTypeDefTransformer: MDXTagTransformer = (
  attrs,
  mdxPath,
  context,
) => {
  if (!isAutoTypeDefAttrs(attrs)) {
    console.warn(
      `<auto-type-def/> Missing or invalid required attrs in ${mdxPath}: ${[
        !attrs.path && "path",
        !attrs.name && "name",
      ]
        .filter(Boolean)
        .join()}`,
    );
    return "";
  }

  const { path: relativePath, name: typeName } = attrs;
  const headingLevel = clamp(1, getHeadingLevel(attrs) ?? 3, 6);
  const absolutePath = path.resolve(path.dirname(mdxPath), relativePath);
  return buildPropsDisplay(absolutePath, typeName, headingLevel, context);
};
