import type { Vector3DA } from "@cubicsui/types";
import { multiplyMatrixVector } from "../../Math/matrix/matrix";
import { D50, D50_TO_D65, D65_TO_D50 } from "../chromaticAdaptationMatrix";

const E = 216 / 24389;
const K = 24389 / 27;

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

export function xyzToLab(xyz: Vector3DA): Vector3DA {
  const [x, y, z] = multiplyMatrixVector(D65_TO_D50, xyz).map(
    (v, i) => v / D50[i],
  );
  const f = (t: number) => (t > E ? Math.cbrt(t) : (K * t + 16) / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}
