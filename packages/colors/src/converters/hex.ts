import type { Vector3DA } from "@cubicsui/types";
import { clamp } from "@cubicsui/utils";

/**
 * Converts sRGB to a hex string.
 * @param rgb `[R, G, B]` from 0 to 1
 * @returns `#RRGGBB` in uppercase
 */
export function rgbToHex(rgb: Vector3DA): string {
  return (
    "#" +
    rgb
      .map((v) =>
        Math.round(clamp(0, v, 1) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase()
  );
}

/**
 * Parses a hex string to sRGB.
 * Accepts `#rgb` and `#rrggbb`, with or without the `#`.
 * @returns `[R, G, B]` from 0 to 1, or `null` when invalid
 */
export function hexToRgb(text: string): Vector3DA | null {
  let hex = text.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(hex))
    hex = hex
      .split("")
      .map((c) => c + c)
      .join(""); // expand #abc
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
  return [0, 2, 4].map(
    (i) => parseInt(hex.slice(i, i + 2), 16) / 255,
  ) as Vector3DA;
}
