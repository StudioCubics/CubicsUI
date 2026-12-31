import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { lchToRgb, rgbToLch } from "../converters/lch";

export const lchFormat: ColorFormat = defineColorFormat({
  key: "lch",
  label: "LCH",
  fragmentMeta: [
    { label: "Lightness", pct: true, scale: 1, min: 0, max: 100 },
    { label: "Chroma", pct: false, scale: 1, min: 0, max: 150 },
    { label: "Hue", pct: false, scale: 1, min: 0, max: 360 },
  ],
  fromSrgb: rgbToLch,
  toSrgb: (c) => lchToRgb(c as Vector3DA),
});
