import type { Matrix3x3, Vector3DA } from "@cubicsui/types";
import { invertMatrix, multiplyMatrixVector } from "../../Math/matrix/matrix";
import type { ColorCoords } from "../formatColor";
import { wrapHue } from "../wrapHue";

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
  [0.2104542553, 0.793617785, -0.0040720468],
  [1.9779984951, -2.428592205, 0.4505937099],
  [0.0259040371, 0.7827717662, -0.808675766],
];
/** Oklab to LMS transformation matrix. */
const OKLAB_TO_LMS = invertMatrix(LMS_TO_OKLAB);

/** Converts Oklab values to XYZ D65. */
export function oklabToXyz(c: Vector3DA): Vector3DA {
  return multiplyMatrixVector(
    LMS_TO_XYZ,
    multiplyMatrixVector(OKLAB_TO_LMS, c).map((v) => v ** 3) as Vector3DA,
  );
}

/** Converts XYZ D65 values to Oklab. */
export function xyzToOklab(xyz: Vector3DA): Vector3DA {
  return multiplyMatrixVector(
    LMS_TO_OKLAB,
    multiplyMatrixVector(XYZ_TO_LMS, xyz).map(Math.cbrt) as Vector3DA,
  );
}

/** Converts polar LCH coordinates to rectangular Lab coordinates. */
export function lchToOklab([l, c, h]: Vector3DA): Vector3DA {
  return [
    l,
    c * Math.cos((h * Math.PI) / 180),
    c * Math.sin((h * Math.PI) / 180),
  ];
}

/** Converts rectangular Lab coordinates to polar LCH coordinates. */
export function oklabToLch([l, a, b]: Vector3DA, eps: number): ColorCoords {
  const c = Math.hypot(a, b);
  return [l, c, c <= eps ? null : wrapHue((Math.atan2(b, a) * 180) / Math.PI)];
}
