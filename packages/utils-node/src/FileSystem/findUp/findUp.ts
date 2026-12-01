import fs from "node:fs";
import path from "node:path";

/**
 * Walks up from `startPath` and returns the directory of the nearest folder containing `fileName`,
 * or null if none is found up to the filesystem root.
 */
export function findUp(startPath: string, fileName: string): string | null {
  let dir = path.dirname(startPath);
  while (true) {
    if (fs.existsSync(path.join(dir, fileName))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return null; // reached the filesystem root
    dir = parent;
  }
}
