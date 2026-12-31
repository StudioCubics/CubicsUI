import type { Vector3DA, Vector4DA } from "@cubicsui/types";
import { clamp } from "@cubicsui/utils";

/** Converts CMYK values to gamma-encoded sRGB. */
export function cmykToRgb([c, m, y, k]: Vector4DA): Vector3DA {
  return [c, m, y].map(
    (v) => (1 - clamp(0, v, 1)) * (1 - clamp(0, k, 1)),
  ) as Vector3DA;
}

/** Converts gamma-encoded sRGB values to CMYK. */
export function rgbToCmyk([r, g, b]: Vector3DA): Vector4DA {
  const k = 1 - Math.max(r, g, b);
  if (k >= 1) return [0, 0, 0, 1]; // pure black, avoids dividing by 0
  return [r, g, b].map((v) => (1 - v - k) / (1 - k)).concat(k) as Vector4DA;
}
