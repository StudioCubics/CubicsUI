import type { CssColorSpace } from "../CssTypes/CssTypes";

/** Spaces that aren't CSS color spaces */
export type NonCssColorSpace = "hsv" | "cmyk";

/** Color spaces including {@link CssColorSpace} and color spaces that arent available in css */
export type ColorSpace = CssColorSpace | NonCssColorSpace;
