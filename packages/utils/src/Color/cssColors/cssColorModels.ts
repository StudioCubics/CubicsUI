import type { ColorCoords, CssColorSpace, Vector3DA } from "@cubicsui/types";
import { clampVector3DA } from "../../Math/clamp/clamp";
import { multiplyMatrixVector as mulMV } from "../../Math/matrix/matrix";
import { D50_TO_D65, D65_TO_D50 } from "../chromaticAdaptationMatrix";
import { hslToRgb, rgbToHsl } from "../converters/hsl";
import { hwbToRgb } from "../converters/hwb";
import { labToXyz, xyzToLab } from "../converters/lab";
import { labToLch, lchToLab } from "../converters/lch";
import { oklabToXyz, xyzToOklab } from "../converters/oklab";
import { cssColorSpaceTransferFunctions as tf } from "./cssColorSpaceTransferFunctions";
import { A98_RGB_TO_XYZ as A98_R2X } from "./rgbSpec/a98RGB";
import { P3_RGB_TO_XYZ as P3_R2X } from "./rgbSpec/displayP3";
import { PROPHOTO_RGB_TO_XYZ as PROPHOTO_R2X } from "./rgbSpec/prophotoRGB";
import { REC2020_RGB_TO_XYZ as REC2020_R2X } from "./rgbSpec/rec2020";
import { fromRgbSpec, rgbSpec } from "./rgbSpec/rgbSpec";
import {
  SRGB,
  SRGB_RGB_TO_XYZ as SRGB_R2X,
  srgbFromXyz,
  srgbToXyz,
} from "./rgbSpec/srgb";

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
    toXyz: (c) => mulMV(D50_TO_D65, c),
    fromXyz: (x) => mulMV(D65_TO_D50, x),
  },
  hsl: {
    toXyz: (c) => srgbToXyz(hslToRgb(c)),
    // out of gamut colors are clipped, hsl can't represent them
    fromXyz: (x) => rgbToHsl(clampVector3DA(0, srgbFromXyz(x), 1)),
  },
  hwb: {
    toXyz: (c) => srgbToXyz(hwbToRgb(c)),
    fromXyz: (x) => {
      const rgb = clampVector3DA(0, srgbFromXyz(x), 1);
      return [rgbToHsl(rgb)[0], Math.min(...rgb), 1 - Math.max(...rgb)];
    },
  },
  lab: { toXyz: labToXyz, fromXyz: xyzToLab },
  lch: {
    toXyz: (c) => labToXyz(lchToLab(c)),
    fromXyz: (x) => labToLch(xyzToLab(x), 0.15),
  },
  oklab: { toXyz: oklabToXyz, fromXyz: xyzToOklab },
  oklch: {
    toXyz: (c) => oklabToXyz(lchToLab(c)),
    fromXyz: (x) => labToLch(xyzToOklab(x), 0.0002),
  },
};
