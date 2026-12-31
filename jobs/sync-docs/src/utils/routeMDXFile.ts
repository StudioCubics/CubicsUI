import fs from "node:fs";
import path from "node:path";
import type { Context } from "../types.js";
import { processCategoryMdx } from "./processCategoryMDX.js";
import { processComponentMdx } from "./processComponentMDX.js";
import { processPkgMDX } from "./processPkgMDX.js";

export function routeMDXFile(
  type: "create" | "update" | "delete",
  mdxPath: string,
  context: Context,
) {
  if (type === "delete") {
    // Optional: remove the corresponding generated file in context.docBaseUrl
    console.log(
      `[DELETED] ${path.relative(context.pkgDetails.pkgSrcPath, mdxPath)}`,
    );
    return;
  }

  // Guard against transient editor temp files
  if (!fs.existsSync(mdxPath)) return;

  const basename = path.basename(mdxPath);
  switch (basename) {
    case "_pkg.mdx":
      processPkgMDX(mdxPath, context);
      break;
    case "_category.mdx":
      processCategoryMdx(mdxPath, context);
      break;
    default:
      processComponentMdx(mdxPath, context);
      break;
  }
}
