import type { Matrix3x3 as M3, Vector3DA as V3 } from "@cubicsui/types";
import { invertMatrix, multiplyMatrixVector } from "../Math/matrix/matrix";

/**
 * Converts CIE xy chromaticity coordinates to CIE XYZ coordinates.
 */
export function xyToXyz(x: number, y: number): V3 {
  return [x / y, 1, (1 - x - y) / y];
}

/**
 * Builds a linear RGB-to-XYZ transformation matrix from RGB primaries
 * and a reference white point.
 *
 * @param red - Red primary chromaticity coordinates (x, y).
 * @param green - Green primary chromaticity coordinates (x, y).
 * @param blue - Blue primary chromaticity coordinates (x, y).
 * @param whitePoint - Reference white point in XYZ coordinates.
 * @returns A 3×3 linear RGB-to-XYZ transformation matrix.
 */
export function rgbToXyzMatrix(
  red: [number, number],
  green: [number, number],
  blue: [number, number],
  whitePoint: V3,
): M3 {
  const [R, G, B] = [red, green, blue].map(([x, y]) => xyToXyz(x, y)) as [
    V3,
    V3,
    V3,
  ];

  const primaryMatrix: M3 = [
    [R[0], G[0], B[0]],
    [R[1], G[1], B[1]],
    [R[2], G[2], B[2]],
  ];

  const scaleFactors = multiplyMatrixVector(
    invertMatrix(primaryMatrix),
    whitePoint,
  );

  return primaryMatrix.map((row) =>
    row.map((value, index) => value * scaleFactors[index]),
  ) as M3;
}
