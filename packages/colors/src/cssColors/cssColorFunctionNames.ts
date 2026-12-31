import type { CssColorFunctionName } from "@cubicsui/types";

export const CSS_COLOR_FUNCTION_NAMES: Set<CssColorFunctionName> =
  new Set<CssColorFunctionName>([
    "rgb",
    "rgba",
    "hsl",
    "hsla",
    "hwb",
    "lab",
    "lch",
    "oklab",
    "oklch",
    "color",
  ]);
