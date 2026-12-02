import type {
  CssAbsoluteSize,
  CssBackgroundComponent,
  CssCalc,
  CssComparisonFunction,
  CssLength,
  CssRelativeSize,
  CssVar,
  CssWideKeyword,
} from "../CssTypes/CssTypes";

/** A single spacing value: a number, a CSS length, a math function or a `var()` reference */
export type CssSpace =
  | number
  | CssLength
  | CssCalc
  | CssComparisonFunction
  | CssVar
  | 0;
/** Loose version of CssSpace, allows normal strings too */
export type CssSpaceLoose =
  | number
  | string
  | CssCalc
  | CssComparisonFunction
  | CssVar
  | 0;

/** `gap`: one value, or two (`row column`) */
export type CssGapValue =
  | CssSpace
  | "normal"
  | `${CssSpace} ${CssSpace}`
  | CssWideKeyword;

/** `padding`: one to four values (`top right bottom left`) */
export type CssPaddingValue =
  | CssSpace
  | `${CssSpace} ${CssSpace}`
  | `${CssSpaceLoose} ${CssSpaceLoose} ${CssSpaceLoose}`
  | `${CssSpaceLoose} ${CssSpaceLoose} ${CssSpaceLoose} ${CssSpaceLoose}`
  | CssWideKeyword;

/** `padding-block` / `padding-inline`: one or two values (`start end`) */
export type CssPaddingAxisValue =
  | CssSpace
  | `${CssSpace} ${CssSpace}`
  | CssWideKeyword;

/** `padding-top` / `-right` / `-bottom` / `-left`: a single value */
export type CssPaddingSideValue = CssSpace | CssWideKeyword;

/** Margin additionally accepts `auto` */
export type CssMarginSpace = CssSpace | "auto";

/** Loose margin value for 3 and 4 value shorthands, additionally accepts `auto` */
export type CssMarginSpaceLoose = CssSpaceLoose | "auto";

/** `margin`: one to four values (`top right bottom left`), each may be `auto` */
export type CssMarginValue =
  | CssMarginSpace
  | `${CssMarginSpace} ${CssMarginSpace}`
  | `${CssMarginSpaceLoose} ${CssMarginSpaceLoose} ${CssMarginSpaceLoose}`
  | `${CssMarginSpaceLoose} ${CssMarginSpaceLoose} ${CssMarginSpaceLoose} ${CssMarginSpaceLoose}`
  | CssWideKeyword;

/** `margin-block` / `margin-inline`: one or two values (`start end`), each may be `auto` */
export type CssMarginAxisValue =
  | CssMarginSpace
  | `${CssMarginSpace} ${CssMarginSpace}`
  | CssWideKeyword;

/** `margin-top` / `-right` / `-bottom` / `-left`: a single value, may be `auto` */
export type CssMarginSideValue = CssMarginSpace | CssWideKeyword;

/**
 * `background`: one or more comma separated layers, each made of a color, image, position, size,
 * repeat style, attachment or box value in any order.
 */
export type CssBackgroundValue =
  | CssBackgroundComponent
  | `${CssBackgroundComponent} ${string}`
  | `${string}, ${string}`
  | CssWideKeyword;

/**
 * `border-top-left-radius`, `border-top-right-radius`, `border-bottom-right-radius`,
 * `border-bottom-left-radius` and the logical `border-start-start-radius`, `border-start-end-radius`,
 * `border-end-start-radius`, `border-end-end-radius`:
 * one value (circle) or two values (`horizontal vertical`, ellipse)
 */
export type CssBorderCornerRadiusValue =
  | CssSpace
  | `${CssSpace} ${CssSpace}`
  | CssWideKeyword;

/**
 * `border-radius`: one to four values (`top-left top-right bottom-right bottom-left`),
 * optionally followed by `/` and one to four vertical values, e.g. `10px 5% / 20px`
 */
export type CssBorderRadiusValue =
  | CssSpace
  | `${CssSpace} ${CssSpace}`
  | `${CssSpaceLoose} ${CssSpaceLoose} ${CssSpaceLoose}`
  | `${CssSpaceLoose} ${CssSpaceLoose} ${CssSpaceLoose} ${CssSpaceLoose}`
  | `${CssSpace} / ${CssSpace}`
  | `${string} / ${string}`
  | CssWideKeyword;
/** Keywords accepted by `width`, `height` and their `min-` / `max-` variants, besides lengths and functions */
type CssSizeBase =
  | CssSpace
  | "min-content"
  | "max-content"
  | "fit-content"
  | "stretch"
  | `fit-content(${string})`
  | CssWideKeyword;

/** `width`, `height`, `min-width` and `min-height`, e.g. `200px`, `50%`, `auto`, `fit-content` */
export type CssSizeValue = CssSizeBase | "auto";

/** `max-width` and `max-height`, same as `CssSizeValue` but accepts `none` instead of `auto` */
export type CssMaxSizeValue = CssSizeBase | "none";

/** `font-size`: a length, a percentage, a keyword or a function, e.g. `1.25rem`, `large`, `clamp(1rem, 2vw, 2rem)` */
export type CssFontSizeValue =
  | CssLength
  | CssAbsoluteSize
  | CssRelativeSize
  | CssCalc
  | CssComparisonFunction
  | CssVar
  | CssWideKeyword
  | number
  | 0;

/** `font-weight`: a keyword or a number from 1 to 1000, e.g. `bold`, `600` */
export type CssFontWeightValue =
  | "normal"
  | "bold"
  | "bolder"
  | "lighter"
  | number
  | `${number}`
  | CssCalc
  | CssComparisonFunction
  | CssVar
  | CssWideKeyword;

/** Generic font family keywords, e.g. `sans-serif`, `monospace` */
export type CssGenericFontFamily =
  | "serif"
  | "sans-serif"
  | "monospace"
  | "cursive"
  | "fantasy"
  | "system-ui"
  | "ui-serif"
  | "ui-sans-serif"
  | "ui-monospace"
  | "ui-rounded"
  | "emoji"
  | "math"
  | "fangsong";

/**
 * `font-family`: a comma separated list of family names, e.g. `Inter, sans-serif`.
 * Family names are free text, so only the generic keywords and the list shape are typed.
 */
export type CssFontFamilyValue =
  | CssGenericFontFamily
  | `${string}, ${string}`
  | CssVar
  | CssWideKeyword;