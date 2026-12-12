import type { Matrix3x3 } from "@cubicsui/types";
import { D65 } from "../chromaticAdaptationMatrix";
import { rgbToXyzMatrix } from "../rgbToXyzMatrix";

export const P3_RGB_TO_XYZ: Matrix3x3 = rgbToXyzMatrix(
  [0.68, 0.32],
  [0.265, 0.69],
  [0.15, 0.06],
  D65,
);
