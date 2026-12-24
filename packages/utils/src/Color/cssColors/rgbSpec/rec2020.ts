import type { Matrix3x3 } from "@cubicsui/types";
import { D65 } from "../../chromaticAdaptationMatrix";
import { rgbToXyz } from "../../rgbToXyz";

export const REC2020_RGB_TO_XYZ: Matrix3x3 = rgbToXyz(
  [0.708, 0.292],
  [0.17, 0.797],
  [0.131, 0.046],
  D65,
);
