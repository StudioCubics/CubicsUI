import type { Vector3DA } from "@cubicsui/types";
import {
  type ColorFormat,
  defineColorFormat,
} from "../colorFormat";

export const rgbFormat: ColorFormat = defineColorFormat({
  key: "rgb",
  label: "RGB",
  fragmentMeta: [
    { label: "Red", pct: false, scale: 255, min: 0, max: 255 },
    { label: "Green", pct: false, scale: 255, min: 0, max: 255 },
    { label: "Blue", pct: false, scale: 255, min: 0, max: 255 },
  ],
  fromSrgb: (rgb) => rgb,
  toSrgb: (c) => c as Vector3DA,
});
