import type { Vector3DA } from "@cubicsui/types";
import { rgbToHex } from "./converters/hex";

export interface FormatHexOptions {
  /** Hex output casing
   * @default "upper" */
  hexCase?: "upper" | "lower";
  /** Writes hex as `#RGB` when each pair repeats (`#FF0000` becomes `#F00`)
   * @default false */
  hexShort?: boolean;
}

/** Formats sRGB as hex, honoring `hexCase` and `hexShort` */
export function formatHex(
  rgb: Vector3DA,
  { hexCase = "upper", hexShort = false }: FormatHexOptions,
): string {
  let hex = rgbToHex(rgb).toUpperCase();
  if (hexShort && /^#(.)\1(.)\2(.)\3$/.test(hex))
    hex = `#${hex[1]}${hex[3]}${hex[5]}`; // #FF0000 -> #F00
  return hexCase === "lower" ? hex.toLowerCase() : hex;
}
