import type { CssColorSpace } from "@cubicsui/types";

/** Spaces accepted by color() and the ones serialized with it */
export const CSS_COLORSPACES_COLOR_FN: Set<CssColorSpace> =
  new Set<CssColorSpace>([
    "srgb",
    "srgb-linear",
    "display-p3",
    "display-p3-linear",
    "a98-rgb",
    "prophoto-rgb",
    "rec2020",
    "xyz",
    "xyz-d50",
    "xyz-d65",
  ]);
/** All css color spaces */
export const CSS_COLORSPACES_ALL: Set<CssColorSpace> = new Set<CssColorSpace>([
  ...CSS_COLORSPACES_COLOR_FN,
  "rgb",
  "hsl",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
]);
