import type { ColorFormat } from "../colorFormat";
import { hexToRgb } from "../converters/hex";
import { formatHex } from "../formatHex";

/** One text input, accepts `#rgb` and `#rrggbb` with or without the `#` */
export const hexFormat: ColorFormat = {
  key: "hex",
  label: "HEX",
  fragmentMeta: [{ label: "Hex color code", pct: false, scale: 1 }],
  toInputs: (rgb, options) => [formatHex(rgb, options)],
  fromInputs: ([text]) => hexToRgb(text),
};
