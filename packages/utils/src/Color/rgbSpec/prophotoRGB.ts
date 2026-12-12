import type { Matrix3x3 } from "@cubicsui/types";
import { D50 } from "../chromaticAdaptationMatrix";
import { rgbToXyzMatrix } from "../rgbToXyzMatrix";

export const PROPHOTO_RGB_TO_XYZ: Matrix3x3 = rgbToXyzMatrix(
  [0.7347, 0.2653],
  [0.1596, 0.8404],
  [0.0366, 0.0001],
  D50,
);
