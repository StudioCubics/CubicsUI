import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { oklchToRgb, rgbToOklch } from "../converters/oklch";

export const oklchFormat: ColorFormat = defineColorFormat({
  key: "oklch",
  label: "OKLCH",
  fragmentMeta: [
    { label: "Lightness", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Chroma", pct: true, scale: 100, min: 0, max: 40 },
    { label: "Hue", pct: false, scale: 1, min: 0, max: 360 },
  ],
  fromSrgb: rgbToOklch,
  toSrgb: (c) => oklchToRgb(c as Vector3DA),
});
