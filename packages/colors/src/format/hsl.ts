import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { hslToRgb, rgbToHsl } from "../converters/hsl";

export const hslFormat: ColorFormat = defineColorFormat({
  key: "hsl",
  label: "HSL",
  fragmentMeta: [
    { label: "Hue", pct: false, scale: 1, min: 0, max: 360 },
    { label: "Saturation", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Lightness", pct: true, scale: 100, min: 0, max: 100 },
  ],
  fromSrgb: rgbToHsl,
  toSrgb: (c) => hslToRgb(c as Vector3DA),
});
