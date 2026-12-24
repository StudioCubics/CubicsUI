import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { wrapHue } from "../wrapHue";

/**
 * Converts HSV to sRGB.
 * @param hsv `[H, S, V]` with H in degrees, S and V from 0 to 1
 * @returns `[R, G, B]` from 0 to 1
 */
export function hsvToRgb([h, s, v]: Vector3DA): Vector3DA {
  const f = (n: number) => {
    const k = (n + wrapHue(h) / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)];
}

/**
 * Converts sRGB to HSV.
 * @param rgb `[R, G, B]` from 0 to 1
 * @param eps Achromatic threshold, a delta at or below it returns a `null` (powerless) hue
 * @returns `[H, S, V]` with H in degrees from 0 to 360, or `null` when achromatic
 */
export function rgbToHsv([r, g, b]: Vector3DA, eps = 1e-9): ColorCoords {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const s = max === 0 ? 0 : d / max;
  if (d <= eps) return [null, s, max];
  const h =
    max === r
      ? (g - b) / d + (g < b ? 6 : 0)
      : max === g
        ? (b - r) / d + 2
        : (r - g) / d + 4;
  return [wrapHue(h * 60), s, max];
}
