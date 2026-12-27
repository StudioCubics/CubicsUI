import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { hsvToRgb, rgbToHsv } from "../converters/hsv";

export const hsvFormat: ColorFormat = defineColorFormat({
  key: "hsv",
  label: "HSV/HSB",
  fragmentMeta: [
    { label: "Hue", pct: false, scale: 1, min: 0, max: 360 },
    { label: "Saturation", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Value", pct: true, scale: 100, min: 0, max: 100 },
  ],
  fromSrgb: rgbToHsv,
  toSrgb: (c) => hsvToRgb(c as Vector3DA),
});
