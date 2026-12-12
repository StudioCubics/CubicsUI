import type { CssColorSpace } from "@cubicsui/types";

/** Coordinates in canonical units (rgb 0-1, hsl/hwb 0-1 + degrees...), `null` is the `none` keyword */
export type ColorCoords = [number | null, number | null, number | null];

/** Number -> string, `none` for missing values */
const n = (v: number | null, scale = 1) =>
  v === null || Number.isNaN(v) ? "none" : String(+(v * scale).toFixed(4));
const pct = (v: number | null) => (v === null ? "none" : `${n(v, 100)}%`);
/** Rounding can land on 360 */
const deg = (v: number | null) =>
  v === null ? "none" : String(+v.toFixed(4) % 360);

export function formatColor(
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
