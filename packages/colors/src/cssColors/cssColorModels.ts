import type { ColorCoords, CssColorSpace, Vector3DA } from "@cubicsui/types";
import { multiplyMatrixVector } from "@cubicsui/utils";
import { D50_TO_D65, D65_TO_D50 } from "../chromaticAdaptationMatrix";
import { hslToXyz, xyzToHsl } from "../converters/hsl";
import { hwbToXyz, xyzToHwb } from "../converters/hwb";
import { labToXyz, xyzToLab } from "../converters/lab";
import { lchToXyz, xyzToLch } from "../converters/lch";
import { oklabToXyz, xyzToOklab } from "../converters/oklab";
import { oklchToXyz, xyzToOklch } from "../converters/oklch";
import { A98_RGB_TO_XYZ as A98_R2X } from "../rgbSpec/a98RGB";
import { P3_RGB_TO_XYZ as P3_R2X } from "../rgbSpec/displayP3";
import { PROPHOTO_RGB_TO_XYZ as PROPHOTO_R2X } from "../rgbSpec/prophotoRGB";
import { REC2020_RGB_TO_XYZ as REC2020_R2X } from "../rgbSpec/rec2020";
import { fromRgbSpec, rgbSpec } from "../rgbSpec/rgbSpec";
import { SRGB, SRGB_RGB_TO_XYZ as SRGB_R2X } from "../rgbSpec/srgb";
import { cssColorSpaceTransferFunctions as tf } from "./cssColorSpaceTransferFunctions";

/** Spaces that have their own conversion, `rgb` is srgb and `xyz` is xyz-d65 */
export type CssColorModel = Exclude<CssColorSpace, "rgb" | "xyz">;

/** Defines conversion functions between a color model and XYZ D65. */
export type CssColorModelSpec = {
  toXyz: (c: Vector3DA) => Vector3DA;
  fromXyz: (x: Vector3DA) => ColorCoords;
};

export const CSS_COLOR_MODELS: Record<CssColorModel, CssColorModelSpec> = {
  srgb: fromRgbSpec(SRGB),
  "srgb-linear": fromRgbSpec(rgbSpec(tf.linear, SRGB_R2X)),
  "display-p3": fromRgbSpec(rgbSpec(tf.srgb, P3_R2X)),
  "display-p3-linear": fromRgbSpec(rgbSpec(tf.linear, P3_R2X)),
  "a98-rgb": fromRgbSpec(rgbSpec(tf.a98, A98_R2X)),
  "prophoto-rgb": fromRgbSpec(rgbSpec(tf.prophoto, PROPHOTO_R2X, true)),
  rec2020: fromRgbSpec(rgbSpec(tf.rec2020, REC2020_R2X)),
  "xyz-d65": { toXyz: (c) => c, fromXyz: (x) => x },
  "xyz-d50": {
    toXyz: (c) => multiplyMatrixVector(D50_TO_D65, c),
    fromXyz: (x) => multiplyMatrixVector(D65_TO_D50, x),
  },
  hsl: { toXyz: hslToXyz, fromXyz: xyzToHsl },
  hwb: { toXyz: hwbToXyz, fromXyz: xyzToHwb },
  lab: { toXyz: labToXyz, fromXyz: xyzToLab },
  lch: { toXyz: lchToXyz, fromXyz: xyzToLch },
  oklab: { toXyz: oklabToXyz, fromXyz: xyzToOklab },
  oklch: { toXyz: oklchToXyz, fromXyz: xyzToOklch },
};
