import fs from "node:fs";
import path from "node:path";
import {
  attrCodec,
  EXTENSION_TO_LANGUAGE_IDENTIFIER,
  indentLines,
} from "@cubicsui/utils";
import type { MDXTagTransformer } from "../../transformers.types.js";
import {
  isAutoSandcubeAttrs,
  listFilesRecursive,
  readSandcubeFileMeta,
} from "./autoSandcube.utils.js";

/**
 * Transforms this
 *
 * `<auto-sandcube src="./playground" title="Button Playground" />`
 * make sure there is an `App.tsx` file with valid react code inside `"./playground"`, as that is used for entrypoint
 *
 * to this
 *
 * ```tsx
 * <Sandcube title="Button Playground">
 *     <SandcubeFile path="/App.tsx">
 *       ```tsx
 *       import { content } from "./data";
 *       import { Button } from "@cubicsui/components";
 *       export default function Home() {
 *         return (
 *           <div>
 *             <Button variant="contained">{content}</Button>
 *           </div>
 *         );
 *       }
 *
 *       ```
 *     </SandcubeFile>
 *     <SandcubeFile path="/data.ts">
 *       ```ts
 *       export const content = "Button Content";
 *
 *       ```
 *     </SandcubeFile>
 * </Sandcube>
 * ```
 *
 * Pass props through a meta tag from the example file to each SandcubeFile like this
 * ```html
 * <!-- #@SANDCUBE_START
 * readOnly: true
 * #@SANDCUBE_END -->
 * <html>...</html>
 * ```
 * works with any language make sure to wrap with comments
 * ```jsx
 * // #@SANDCUBE_START
 * // hidden: true
 * // #@SANDCUBE_END -->
 * const C=()=><div/>
 * ```
 */
export const autoSandcubeTransformer: MDXTagTransformer = (
  attrs,
  mdxPath,
  _,
) => {
  if (!isAutoSandcubeAttrs(attrs)) {
    console.warn(
      `<auto-sandcube/> Missing or invalid required attrs in ${mdxPath}: ${[!attrs.src && "src", !attrs.title && "title"].filter(Boolean).join()}`,
    );
    return "";
  }
  const { src, title, baseDir, ...rest } = attrs;
  const absoluteSrcPath = path.resolve(path.dirname(mdxPath), src);
  if (!fs.statSync(absoluteSrcPath, { throwIfNoEntry: false })?.isDirectory()) {
    console.warn(`<auto-sandcube/> Source not found: ${absoluteSrcPath}`);
    return "";
  }
  function formatter(rootDir: string, relativeFilePath: string) {
    const content = fs.readFileSync(
      path.join(rootDir, relativeFilePath),
      "utf-8",
    );
    const ext = path.extname(relativeFilePath);
    const language =
      EXTENSION_TO_LANGUAGE_IDENTIFIER[ext] ?? ext.replace(".", "");

    const { meta, content: cleanContent } = readSandcubeFileMeta(content);
    const indentedContent = indentLines(cleanContent, "      ");
    const SCFileProps = attrCodec.stringify(
      {
        path: `/${relativeFilePath}`,
        ...meta,
      },
      { syntax: "jsx" },
    );
    return `  <SandcubeFile ${SCFileProps}>
    \`\`\`${language}
${indentedContent}
    \`\`\`
  </SandcubeFile>`;
  }

  const children = listFilesRecursive(absoluteSrcPath, baseDir as string)
    .filter((p) => p !== "config.json")
    .map((p) => formatter(absoluteSrcPath, p))
    .join("\n");

  const SCProps = attrCodec.stringify(
    {
      title,
      ...rest,
    },
    { syntax: "jsx" },
  );

  return `<Sandcube ${SCProps}>
${children}
</Sandcube>`;
};
