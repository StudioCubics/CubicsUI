import type { Vector3DA } from "@cubicsui/types";
import { multiplyMatrixVector } from "../../Math/matrix/matrix";
import { D50, D50_TO_D65, D65_TO_D50 } from "../chromaticAdaptationMatrix";

/** CIE epsilon (216/24389), the threshold between the cubic and linear segments of the Lab transfer function. */
const E = 216 / 24389;
/** CIE kappa (24389/27), the slope of the linear segment of the Lab transfer function. */
const K = 24389 / 27;

/**
 * Converts CIE Lab (D50 white point) to XYZ D65.
 * @param lab `[L, a, b]` with L from 0 to 100, a and b unbounded (about -125 to 125 in practice)
 */
export function labToXyz([l, a, b]: Vector3DA): Vector3DA {
  const fy = (l + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  const cube = (f: number) => (f ** 3 > E ? f ** 3 : (116 * f - 16) / K);
  const y = l > K * E ? fy ** 3 : l / K;
  return multiplyMatrixVector(D50_TO_D65, [
    cube(fx) * D50[0],
    y * D50[1],
    cube(fz) * D50[2],
  ]);
}

/**
 * Converts XYZ D65 to CIE Lab (D50 white point).
 * @returns `[L, a, b]` with L from 0 to 100
 */
export function xyzToLab(xyz: Vector3DA): Vector3DA {
  const [x, y, z] = multiplyMatrixVector(D65_TO_D50, xyz).map(
    (v, i) => v / D50[i],
  );
  const f = (t: number) => (t > E ? Math.cbrt(t) : (K * t + 16) / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}