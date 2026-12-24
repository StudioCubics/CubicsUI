import type { Matrix3x3, Vector3DA } from "@cubicsui/types";
import { multiplyMatrixVector } from "../../../Math/matrix/matrix";
import { D65 } from "../../chromaticAdaptationMatrix";
import { rgbToXyz } from "../../rgbToXyz";
import { cssColorSpaceTransferFunctions } from "../cssColorSpaceTransferFunctions";
import { type RgbSpec, rgbSpec } from "./rgbSpec";

export const SRGB_RGB_TO_XYZ: Matrix3x3 = rgbToXyz(
  [0.64, 0.33],
  [0.3, 0.6],
  [0.15, 0.06],
  D65,
);
export const SRGB: RgbSpec = rgbSpec(
  cssColorSpaceTransferFunctions.srgb,
  SRGB_RGB_TO_XYZ,
);
/** Convert srgb to Xyz by multiplying the vector with SRGB.toXyz */
export function srgbToXyz(c: Vector3DA): Vector3DA {
  return multiplyMatrixVector(SRGB.toXyz, c.map(SRGB.decode) as Vector3DA);
}
/** Convert srgb to Xyz by multiplying the vector with SRGB.fromXyz */
export function srgbFromXyz(x: Vector3DA): Vector3DA {
  return multiplyMatrixVector(SRGB.fromXyz, x).map(SRGB.encode) as Vector3DA;
}
