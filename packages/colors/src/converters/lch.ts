import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { clampVector3DA } from "@cubicsui/utils";
import { srgbFromXyz, srgbToXyz } from "../rgbSpec/srgb";
import { labToXyz, xyzToLab } from "./lab";
import { labToLch, lchToLab } from "./polar";

const CHROMA_THRESHOLD = 0.15;

/**
 * Converts LCH values to XYZ D65.
 *
 * @param lch LCH coordinates `[L, C, h]`
 * @returns XYZ D65 coordinates.
 */
export function lchToXyz(lch: Vector3DA): Vector3DA {
  return labToXyz(lchToLab(lch));
}

/**
 * Converts XYZ D65 values to LCH.
 *
 * @param xyz XYZ D65 coordinates.
 * @returns LCH coordinates `[L, C, h]`
 */
export function xyzToLch(xyz: Vector3DA): ColorCoords {
  return labToLch(xyzToLab(xyz), CHROMA_THRESHOLD);
}

/**
 * Converts LCH (D50 white point) to gamma-encoded sRGB.
 * @param lch `[L, C, h]` with L from 0 to 100 and h in degrees.
 * @returns `[R, G, B]` with each component from 0 to 1.
 */
export function lchToRgb(lch: Vector3DA): Vector3DA {
  return clampVector3DA(0, srgbFromXyz(lchToXyz(lch)), 1);
}

/**
 * Converts gamma-encoded sRGB to LCH (D50 white point).
 * @param rgb `[R, G, B]` with each component from 0 to 1.
 * @returns `[L, C, h]` with h in degrees, or null when achromatic.
 */
export function rgbToLch(rgb: Vector3DA): ColorCoords {
  return xyzToLch(srgbToXyz(rgb));
}
