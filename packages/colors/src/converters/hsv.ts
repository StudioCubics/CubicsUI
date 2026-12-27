import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { wrapHue } from "../wrapHue";

/** Tolerance for detecting achromatic RGB colors. */
const EPS_RGB = 1e-6;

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
 * Converts gamma-encoded sRGB to HSV.
 * @param rgb `[R, G, B]` with each component from 0 to 1.
 * @returns `[H, S, V]` with H in degrees from 0 to 360, S and V from 0 to 1, or `null` for H when achromatic.
 */
export function rgbToHsv([r, g, b]: Vector3DA): ColorCoords {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const s = max === 0 ? 0 : d / max;
  if (d <= EPS_RGB) return [null, s, max];
  const h =
    max === r
      ? (g - b) / d + (g < b ? 6 : 0)
      : max === g
        ? (b - r) / d + 2
        : (r - g) / d + 4;
  return [wrapHue(h * 60), s, max];
}
