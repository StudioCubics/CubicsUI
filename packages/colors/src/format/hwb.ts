import type { Vector3DA } from "@cubicsui/types";
import { type ColorFormat, defineColorFormat } from "../colorFormat";
import { hwbToRgb, rgbToHwb } from "../converters/hwb";

export const hwbFormat: ColorFormat = defineColorFormat({
  key: "hwb",
  label: "HWB",
  fragmentMeta: [
    { label: "Hue", pct: false, scale: 1, min: 0, max: 360 },
    { label: "Whiteness", pct: true, scale: 100, min: 0, max: 100 },
    { label: "Blackness", pct: true, scale: 100, min: 0, max: 100 },
  ],
  fromSrgb: rgbToHwb,
  toSrgb: (c) => hwbToRgb(c as Vector3DA),
});
