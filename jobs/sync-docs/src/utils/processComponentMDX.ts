import fs from "node:fs";
import path from "node:path";
import { toCamelCase } from "@cubicsui/utils";
import matter from "gray-matter";
import { dfName } from "../constants/global.js";
import { transformKnownJSDocTags } from "../transformers/jsdoc/transformKnownJSDocTags.js";
import { transformKnownMDXTags } from "../transformers/mdx/transformKnownMDXTags.js";
import type { Context } from "../types.js";
import { finaliseMDX } from "./finaliseMDX.js";
import { getCategoryFromPath } from "./getCategoryFromPath.js";
import { shortDestFile, shortMdxPath } from "./pathShorteners.js";

export interface ComponentFrontmatter {
  [key: string]: unknown;
  title: string;
  category: string | undefined;
  id: string;
  packageVersion?: number;
}

export function processComponentMdx(mdxPath: string, context: Context): void {
  const raw = fs.readFileSync(mdxPath, "utf8");
  const { data: existingFrontmatter, content } = matter(raw);
  const componentName = path.basename(mdxPath, ".mdx");
  const category = getCategoryFromPath(mdxPath, context);
  const id = toCamelCase(componentName);
  let transformedContent = transformKnownMDXTags(content, mdxPath, context);
  transformedContent = transformKnownJSDocTags(transformedContent, context);

  const frontmatter: ComponentFrontmatter = {
    title: componentName,
    category,
    id,
    packageVersion: context.pkgDetails.version,
    ...existingFrontmatter,
  };
  // When the file sits in a folder of the same name (e.g. KeyboardEvents/KeyboardEvents.mdx),
  // the component *is* the category, so don't nest it twice
  const categoryId = toCamelCase(category);
  const destDir =
    categoryId === id
      ? path.join(context.docBaseUrl, categoryId)
      : path.join(context.docBaseUrl, categoryId, id);

  const destFile = path.join(destDir, `${dfName}.mdx`);

  fs.mkdirSync(destDir, {
    recursive: true,
  });

  transformedContent = finaliseMDX(transformedContent, frontmatter);

  fs.writeFileSync(destFile, transformedContent);

  console.log(
    `(component) ✓ ${shortMdxPath(mdxPath)} -> ${shortDestFile(destFile)}`,
  );
}
