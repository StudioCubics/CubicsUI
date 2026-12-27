import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { labToRgb, rgbToLab } from "../converters/lab";

export const labFormat: ColorFormat = defineColorFormat({
  key: "lab",
  label: "LAB",
  fragmentMeta: [
    { label: "Lightness", pct: true, scale: 1, min: 0, max: 100 },
    { label: "Green Red", pct: false, scale: 1, min: -125, max: 125 },
    { label: "Blue Yellow", pct: false, scale: 1, min: -125, max: 125 },
  ],
  fromSrgb: rgbToLab,
  toSrgb: (c) => labToRgb(c as Vector3DA),
});
