import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { wrapHue } from "../wrapHue";

/**
 * Converts polar LCH coordinates to rectangular Lab coordinates.
 * Works for both CIE Lab and Oklab, the math is the same.
 * @param lch `[L, C, H]` with H in degrees
 */
export function lchToLab([l, c, h]: Vector3DA): Vector3DA {
  return [
    l,
    c * Math.cos((h * Math.PI) / 180),
    c * Math.sin((h * Math.PI) / 180),
  ];
}

/**
 * Converts rectangular Lab coordinates to polar LCH coordinates.
 * Works for both CIE Lab and Oklab, the math is the same.
 * @param lab `[L, a, b]`
 * @param eps Achromatic threshold, a chroma at or below it returns a `null` (powerless) hue.
 * It must be scaled to the space's chroma range (about 0.4 for Oklab, about 150 for CIE Lab)
 * @returns `[L, C, H]` with H in degrees from 0 to 360, or `null` when achromatic
 */
export function labToLch([l, a, b]: Vector3DA, eps: number): ColorCoords {
  const c = Math.hypot(a, b);
  return [l, c, c <= eps ? null : wrapHue((Math.atan2(b, a) * 180) / Math.PI)];
}
