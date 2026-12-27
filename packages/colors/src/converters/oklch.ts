import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { clampVector3DA } from "@cubicsui/utils";
import { srgbFromXyz, srgbToXyz } from "../rgbSpec/srgb";
import { oklabToXyz, xyzToOklab } from "./oklab";
import { labToLch, lchToLab } from "./polar";

const CHROMA_THRESHOLD = 0.0002;

/**
 * Converts Oklch values to XYZ D65.
 *
 * @param c Oklch coordinates `[L, C, h]`
 * @returns XYZ D65 coordinates.
 */
export function oklchToXyz(c: Vector3DA): Vector3DA {
  return oklabToXyz(lchToLab(c));
}

/**
 * Converts XYZ D65 values to Oklch.
 *
 * @param xyz XYZ D65 coordinates.
 * @returns Oklch coordinates `[L, C, h]`
 */
export function xyzToOklch(xyz: Vector3DA): ColorCoords {
  return labToLch(xyzToOklab(xyz), CHROMA_THRESHOLD);
}

/**
 * Converts Oklch to gamma-encoded sRGB.
 * @param oklch `[L, C, h]` with L from 0 to 1 and h in degrees.
 * @returns `[R, G, B]` with each component from 0 to 1.
 */
export function oklchToRgb(oklch: Vector3DA): Vector3DA {
  return clampVector3DA(0, srgbFromXyz(oklchToXyz(oklch)), 1);
}

/**
 * Converts gamma-encoded sRGB to Oklch.
 * @param rgb `[R, G, B]` with each component from 0 to 1.
 * @returns `[L, C, h]` with L from 0 to 1 and h in degrees, or null when achromatic.
 */
export function rgbToOklch(rgb: Vector3DA): ColorCoords {
  return xyzToOklch(srgbToXyz(rgb));
}
