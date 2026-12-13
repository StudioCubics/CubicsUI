import type { AttributeValue } from "@cubicsui/types";

/** The markers delimiting the meta block inside an example file */
export interface SandcubeSigOptions {
  /** Marker that opens the meta block @default "#@SANDCUBE_START" */
  start?: string;
  /** Marker that closes the meta block @default "#@SANDCUBE_END" */
  end?: string;
}

/** The result of parsing an example file for its meta block */
export interface ParsedFile {
  /** The key/value pairs found in the meta block, `null` if the file has no complete meta block */
  meta: Record<string, unknown> | null;
  /** The file content with the meta block lines removed */
  content: string;
}

/** The attrs accepted by `<auto-sandcube/>`, any extra attr is passed through to `<Sandcube/>` */
export interface AutoSandcubeAttrs {
  /** The title of the Sandcube */
  title: string;
  /** Path to the directory containing the example files, relative to the mdx file */
  src: string;
  /** The directory the `<SandcubeFile/>` paths are made relative to @default src */
  baseDir?: string;
  [key: string]: AttributeValue;
}