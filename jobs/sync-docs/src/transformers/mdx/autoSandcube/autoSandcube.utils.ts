import fs from "node:fs";
import path from "node:path";
import type { AttributeValue } from "@cubicsui/types";
import { META_LINE_RE, WRAP_QUOTES_RE } from "../../transformers.utils.js";
import type {
  AutoSandcubeAttrs,
  ParsedFile,
  SandcubeSigOptions,
} from "./autoSandcube.types.js";

/** The default markers delimiting the meta block inside an example file */
export const SANDCUBE_SIG_OPTIONS: Required<SandcubeSigOptions> = {
  start: "#@SANDCUBE_START",
  end: "#@SANDCUBE_END",
};
/** Narrows parsed attrs to the shape `<auto-sandcube/>` requires */
export function isAutoSandcubeAttrs(
  attrs: Record<string, AttributeValue>,
): attrs is AutoSandcubeAttrs {
  return (
    typeof attrs.src === "string" &&
    attrs.src !== "" &&
    typeof attrs.title === "string" &&
    attrs.title !== "" &&
    (attrs.baseDir === undefined || typeof attrs.baseDir === "string")
  );
}
/**
 * Reads any file, finds the first start tag, takes everything up to the
 * end tag, and parses it as key/value pairs
 * Returns the meta object and the file content with the meta block removed.
 */
export function readSandcubeFileMeta(
  text: string,
  opts?: SandcubeSigOptions,
): ParsedFile {
  const start = opts?.start ?? SANDCUBE_SIG_OPTIONS.start;
  const end = opts?.end ?? SANDCUBE_SIG_OPTIONS.end;

  const startIdx = text.indexOf(start);
  if (startIdx === -1) return { meta: null, content: text };

  const bodyStart = startIdx + start.length;
  const endIdx = text.indexOf(end, bodyStart);
  if (endIdx === -1) return { meta: null, content: text };

  const meta: Record<string, string | boolean> = {};
  for (const line of text.slice(bodyStart, endIdx).split(/\r?\n/)) {
    const m = META_LINE_RE.exec(line);
    if (!m?.[1] || !m[2]) continue;

    const key = m[1];
    const value = m[2].replace(WRAP_QUOTES_RE, "$2");
    meta[key] = value === "true" ? true : value === "false" ? false : value;
  }

  // Remove whole lines from the start tag's line through the end tag's line,
  // which also drops any comment opener/closer sitting on those lines
  const removeFrom = text.lastIndexOf("\n", startIdx) + 1;
  const nl = text.indexOf("\n", endIdx + end.length);
  const removeTo = nl === -1 ? text.length : nl + 1;

  return { meta, content: text.slice(0, removeFrom) + text.slice(removeTo) };
}
/**
 * Recursively lists every file under `dirPath`.
 * Returns paths relative to `baseDir`, using `/` separators on every OS.
 */
export function listFilesRecursive(
  dirPath: string,
  baseDir: string = dirPath,
): string[] {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const entryPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      return listFilesRecursive(entryPath, baseDir);
    }
    return [path.relative(baseDir, entryPath).split(path.sep).join("/")];
  });
}
