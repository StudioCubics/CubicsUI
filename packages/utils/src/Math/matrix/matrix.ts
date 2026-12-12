import type { Matrix3x3, Vector3DA } from "@cubicsui/types";

/** Multiplies a 3×3 matrix by a 3D vector. */
export const multiplyMatrixVector = (m: Matrix3x3, v: Vector3DA): Vector3DA => [
  m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
  m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
  m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
];

/** Multiplies two 3×3 matrices. */
export const multiplyMatrices = (a: Matrix3x3, b: Matrix3x3): Matrix3x3 =>
  a.map((row) =>
    [0, 1, 2].map(
      (j) => row[0] * b[0][j] + row[1] * b[1][j] + row[2] * b[2][j],
    ),
  ) as Matrix3x3;

/** Calculates the inverse of a 3×3 matrix. */
export const invertMatrix = (m: Matrix3x3): Matrix3x3 => {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  const A = e * i - f * h;
  const B = f * g - d * i;
  const C = d * h - e * g;
  const det = a * A + b * B + c * C;
  if (det === 0) {
    throw new RangeError("Cannot invert a singular matrix.");
  }
  return [
    [A / det, (c * h - b * i) / det, (b * f - c * e) / det],
    [B / det, (a * i - c * g) / det, (c * d - a * f) / det],
    [C / det, (b * g - a * h) / det, (a * e - b * d) / det],
  ];
};
