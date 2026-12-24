import type { Matrix3x3 } from "@cubicsui/types";
import { D65 } from "../../chromaticAdaptationMatrix";
import { rgbToXyz } from "../../rgbToXyz";

export const A98_RGB_TO_XYZ: Matrix3x3 = rgbToXyz(
  [0.64, 0.33],
  [0.21, 0.71],
  [0.15, 0.06],
  D65,
);
