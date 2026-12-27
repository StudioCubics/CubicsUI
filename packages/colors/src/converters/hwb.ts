import type { ColorCoords, Vector3DA } from "@cubicsui/types";
import { clampVector3DA } from "@cubicsui/utils";
import { srgbFromXyz, srgbToXyz } from "../rgbSpec/srgb";
import { hslToRgb, rgbToHsl } from "./hsl";

/**
 * Converts HWB values to gamma-encoded sRGB.
 * @param hwb `[H, W, B]` with H in degrees and W, B from 0 to 1.
 * @returns `[R, G, B]` with each component from 0 to 1.
 */
export function hwbToRgb([h, w, b]: Vector3DA): Vector3DA {
  if (w + b >= 1) {
    const gray = w / (w + b);
    return [gray, gray, gray];
  }
  return hslToRgb([h, 1, 0.5]).map((v) => v * (1 - w - b) + w) as Vector3DA;
}
/**
 * Converts gamma-encoded sRGB values to HWB.
 * @param rgb sRGB coordinates `[R, G, B]`, each ranging from 0 to 1.
 * @returns `[H, W, B]` with H in degrees from 0 to 360, or `null` when achromatic, and W, B from 0 to 1.
 */
export function rgbToHwb(rgb: Vector3DA): ColorCoords {
  return [rgbToHsl(rgb)[0], Math.min(...rgb), 1 - Math.max(...rgb)];
}

/**
 * Converts HWB values to XYZ D65.
 * @param hwb HWB coordinates `[H, W, B]`
 * @returns XYZ D65 coordinates.
 */
export function hwbToXyz(hwb: Vector3DA): Vector3DA {
  return srgbToXyz(hwbToRgb(hwb));
}

/**
 * Converts XYZ D65 values to HWB.
 * @param xyz XYZ D65 coordinates.
 * @returns HWB coordinates `[H, W, B]`
 */
export function xyzToHwb(xyz: Vector3DA): ColorCoords {
  return rgbToHwb(clampVector3DA(0, srgbFromXyz(xyz), 1));
}
