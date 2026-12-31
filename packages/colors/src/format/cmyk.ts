import type { Vector4DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { cmykToRgb, rgbToCmyk } from "../converters/cmyk";

export const cmykFormat: ColorFormat = defineColorFormat({
  key: "cmyk",
  label: "CMYK",
  fragmentMeta: [
    { label: "Cyan", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Magenta", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Yellow", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Key", pct: true, scale: 100, min: 0, max: 100 },
  ],
  fromSrgb: rgbToCmyk,
  toSrgb: (c) => cmykToRgb(c as Vector4DA),
});
