import type { Matrix3x3, Vector3DA } from "@cubicsui/types";
import {
  invertMatrix,
  multiplyMatrices,
  multiplyMatrixVector,
} from "../../Math/matrix/matrix";
import { D50_TO_D65 } from "../chromaticAdaptationMatrix";
import type { CssColorModelSpec } from "../cssColors/cssColorModels";

/*  Defines the transfer functions and transformation matrices for an RGB color space. */
export type RgbSpec = {
  decode: (v: number) => number;
  encode: (v: number) => number;
  toXyz: Matrix3x3; // linear -> XYZ D65
  fromXyz: Matrix3x3;
};

/** Creates an RGB color space specification with its transfer functions
 * and RGB-to-XYZ transformation matrices. */
export function rgbSpec(
  tf: { decode: RgbSpec["decode"]; encode: RgbSpec["encode"] },
  prim: Matrix3x3,
  d50 = false,
): RgbSpec {
  const toXyz = d50 ? multiplyMatrices(D50_TO_D65, prim) : prim;
  return { ...tf, toXyz, fromXyz: invertMatrix(toXyz) };
}

/** Creates color model conversion functions from an RGB specification. */
export function fromRgbSpec(s: RgbSpec): CssColorModelSpec {
  return {
    toXyz: (c) => multiplyMatrixVector(s.toXyz, c.map(s.decode) as Vector3DA),
    fromXyz: (x) =>
      multiplyMatrixVector(s.fromXyz, x).map(s.encode) as Vector3DA,
  };
}
