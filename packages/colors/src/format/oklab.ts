import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { oklabToRgb, rgbToOklab } from "../converters/oklab";

export const oklabFormat: ColorFormat = defineColorFormat({
  key: "oklab",
  label: "OKLAB",
  fragmentMeta: [
    { label: "Lightness", pct: true, scale: 100, min: 0, max: 100 },
    {
      label: "Green Red",
      pct: false,
      scale: 1,
      decimals: 3,
      min: -0.4,
      max: 0.4,
    },
    {
      label: "Blue Yellow",
      pct: false,
      scale: 1,
      decimals: 3,
      min: -0.4,
      max: 0.4,
    },
  ],
  fromSrgb: rgbToOklab,
  toSrgb: (c) => oklabToRgb(c as Vector3DA),
});
