import type { Matrix3x3 as M3, Vector3DA as V3 } from "@cubicsui/types";
import {
  invertMatrix,
  multiplyMatrices,
  multiplyMatrixVector,
} from "../Math/matrix/matrix";
import { xyToXyz } from "./rgbToXyzMatrix";

/** Bradford chromatic adaptation transformation matrix. */
export const BRADFORD: M3 = [
  [0.8951, 0.2664, -0.1614],
  [-0.7502, 1.7135, 0.0367],
  [0.0389, -0.0685, 1.0296],
];
/**
 * Calculates a Bradford chromatic adaptation matrix between two white points.
 *
 * @param sourceWhite - Source white point in XYZ coordinates.
 * @param targetWhite - Target white point in XYZ coordinates.
 * @returns A 3×3 matrix that adapts XYZ values between the white points.
 */
export function chromaticAdaptationMatrix(
  sourceWhite: V3,
  targetWhite: V3,
): M3 {
  const sourceConeResponse = multiplyMatrixVector(BRADFORD, sourceWhite);
  const targetConeResponse = multiplyMatrixVector(BRADFORD, targetWhite);

  const coneScale: M3 = [
    [targetConeResponse[0] / sourceConeResponse[0], 0, 0],
    [0, targetConeResponse[1] / sourceConeResponse[1], 0],
    [0, 0, targetConeResponse[2] / sourceConeResponse[2]],
  ];

  return multiplyMatrices(
    invertMatrix(BRADFORD),
    multiplyMatrices(coneScale, BRADFORD),
  );
}

/** CIE standard illuminant D65 white point in XYZ coordinates. about 6500K */
export const D65: V3 = xyToXyz(0.3127, 0.329);

/** CIE standard illuminant D50 white point in XYZ coordinates. about 5000K */
export const D50: V3 = xyToXyz(0.3457, 0.3585);

/** Bradford chromatic adaptation matrix from D65 to D50. */
export const D65_TO_D50: M3 = chromaticAdaptationMatrix(D65, D50);

/** Bradford chromatic adaptation matrix from D50 to D65. */
export const D50_TO_D65: M3 = chromaticAdaptationMatrix(D50, D65);
