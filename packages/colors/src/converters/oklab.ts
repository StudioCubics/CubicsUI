import type { Matrix3x3, Vector3DA } from "@cubicsui/types";
import {
  clampVector3DA,
  invertMatrix,
  multiplyMatrixVector,
} from "@cubicsui/utils";
import { srgbFromXyz, srgbToXyz } from "../rgbSpec/srgb";

/** XYZ D65 to LMS transformation matrix. */
const XYZ_TO_LMS: Matrix3x3 = [
  [0.819022437996703, 0.3619062600528904, -0.1288737815209879],
  [0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
  [0.0481771893596242, 0.2642395317527308, 0.6335478284694309],
];
/** LMS to XYZ D65 transformation matrix. */
const LMS_TO_XYZ = invertMatrix(XYZ_TO_LMS);
/** LMS to Oklab transformation matrix. */
const LMS_TO_OKLAB: Matrix3x3 = [
  [0.210454268309314, 0.7936177747023054, -0.0040720430116193],
  [1.9779985324311684, -2.42859224204858, 0.450593709617411],
  [0.0259040424655478, 0.7827717124575296, -0.8086757549230774],
];
/** Oklab to LMS transformation matrix. */
const OKLAB_TO_LMS = invertMatrix(LMS_TO_OKLAB);

/**
 * Converts Oklab values to XYZ D65.
 * @param oklab `[L, a, b]` with L from 0 to 1, a and b about -0.4 to 0.4
 */
export function oklabToXyz(c: Vector3DA): Vector3DA {
  return multiplyMatrixVector(
    LMS_TO_XYZ,
    multiplyMatrixVector(OKLAB_TO_LMS, c).map((v) => v ** 3) as Vector3DA,
  );
}
/**
 * Converts XYZ D65 values to Oklab.
 * @returns `[L, a, b]` with L from 0 to 1
 */
export function xyzToOklab(xyz: Vector3DA): Vector3DA {
  return multiplyMatrixVector(
    LMS_TO_OKLAB,
    multiplyMatrixVector(XYZ_TO_LMS, xyz).map(Math.cbrt) as Vector3DA,
  );
}

/**
 * Converts Oklab to gamma-encoded sRGB.
 * @param oklab `[L, a, b]` with L from 0 to 1.
 * @returns `[R, G, B]` with each component from 0 to 1.
 */
export function oklabToRgb(oklab: Vector3DA): Vector3DA {
  return clampVector3DA(0, srgbFromXyz(oklabToXyz(oklab)), 1);
}

/**
 * Converts gamma-encoded sRGB to Oklab.
 * @param rgb `[R, G, B]` with each component from 0 to 1.
 * @returns `[L, a, b]` with L from 0 to 1.
 */
export function rgbToOklab(rgb: Vector3DA): Vector3DA {
  return xyzToOklab(srgbToXyz(rgb));
}
