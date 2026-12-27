import type { Vector3DA } from "@cubicsui/types";

/**
 * Converts CIE xy chromaticity coordinates to CIE XYZ coordinates.
 */
export function xyToXyz(x: number, y: number): Vector3DA {
  return [x / y, 1, (1 - x - y) / y];
}
