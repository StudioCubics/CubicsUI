import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { clampVector3DA } from "@cubicsui/utils";
import { srgbFromXyz, srgbToXyz } from "../rgbSpec/srgb";
import { wrapHue } from "../wrapHue";

/** Tolerance for detecting achromatic RGB colors. */
const EPS_RGB = 1e-6;

/**
 * Converts HSL values to gamma-encoded sRGB.
 * @param hsl `[H, S, L]` with H in degrees and S, L from 0 to 1.
 * @returns `[R, G, B]` with each component from 0 to 1.
 */
export function hslToRgb([h, s, l]: Vector3DA): Vector3DA {
  const hh = wrapHue(h);
  const f = (n: number) => {
    const k = (n + hh / 30) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

/**
 * Converts gamma-encoded sRGB values to HSL.
 * @param rgb `[R, G, B]` with each component from 0 to 1.
 * @returns `[H, S, L]` with H in degrees from 0 to 360 or `null` when achromatic, and S, L from 0 to 1.
 */
export function rgbToHsl([r, g, b]: Vector3DA): ColorCoords {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const l = (max + min) / 2;
  if (d < EPS_RGB) return [null, 0, l];
  const s = l === 0 || l === 1 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === r) h = (g - b) / d;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [wrapHue(h * 60), s, l];
}

/**
 * Converts HSL values to XYZ D65.
 *
 * @param hsl HSL coordinates `[H, S, L]`
 * @returns XYZ D65 coordinates.
 */
export function hslToXyz(hsl: Vector3DA): Vector3DA {
  return srgbToXyz(hslToRgb(hsl));
}

/**
 * Converts XYZ D65 values to HSL.
 *
 * @param xyz XYZ D65 coordinates.
 * @returns HSL coordinates `[H, S, L]`
 */
export function xyzToHsl(xyz: Vector3DA): ColorCoords {
  const rgb = clampVector3DA(0, srgbFromXyz(xyz), 1);
  return rgbToHsl(rgb);
}
