import type { ColorCoords, CssColorSpace } from "@cubicsui/types";

/** Number -> string, `none` for missing values */
const n = (v: number | null, scale = 1) =>
  v === null || Number.isNaN(v) ? "none" : String(+(v * scale).toFixed(4));
const pct = (v: number | null) => (v === null ? "none" : `${n(v, 100)}%`);
/** Rounding can land on 360 */
const deg = (v: number | null) =>
  v === null ? "none" : String(+v.toFixed(4) % 360);

/**
 * Formats color coordinates as a CSS color string, using the modern space separated syntax.
 * Values are rounded to 4 decimals and `null` coordinates are written as `none`.
 * - `rgb`: channels scaled from 0-1 to 0-255
 * - `hsl`, `hwb`: hue in degrees, the other two as percentages
 * - `lab`, `oklab`: plain numbers
 * - `lch`, `oklch`: lightness and chroma as plain numbers, hue in degrees
 * - every other space: `color(<space> c1 c2 c3)`
 *
 * @param space Target color space, the coordinates must already be in this space
 * @param c Coordinates in canonical units, see {@link ColorCoords}
 * @param alpha Alpha from 0 to 1, omitted from the output when `1`, `none` when `null`
 * @returns A CSS color string
 * @example
 * ```ts
 * cssColorStringFormatter("rgb", [1, 0, 0], 1); // "rgb(255 0 0)"
 * cssColorStringFormatter("oklch", [0.628, 0.2577, 29.2339], 0.5); // "oklch(0.628 0.2577 29.2339 / 0.5)"
 * cssColorStringFormatter("display-p3", [1, 0, 0], 1); // "color(display-p3 1 0 0)"
 * ```
 */
export function cssColorStringFormatter(
  space: CssColorSpace,
  c: ColorCoords,
  alpha: number | null,
): string {
  const a = alpha === 1 ? "" : ` / ${n(alpha)}`;
  switch (space) {
    case "rgb":
      return `rgb(${n(c[0], 255)} ${n(c[1], 255)} ${n(c[2], 255)}${a})`;
    case "hsl":
    case "hwb":
      return `${space}(${deg(c[0])} ${pct(c[1])} ${pct(c[2])}${a})`;
    case "lab":
    case "oklab":
      return `${space}(${n(c[0])} ${n(c[1])} ${n(c[2])}${a})`;
    case "lch":
    case "oklch":
      return `${space}(${n(c[0])} ${n(c[1])} ${deg(c[2])}${a})`;
    default:
      return `color(${space} ${c.map((v) => n(v)).join(" ")}${a})`;
  }
}
