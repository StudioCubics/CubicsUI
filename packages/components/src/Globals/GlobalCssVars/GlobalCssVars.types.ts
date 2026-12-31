import type { CssColor, CssLength, WithCSSProperties } from "@cubicsui/types";
import type { CSSProperties } from "react";
export interface BorderRadiusTokens {
  /** Smallest border radius */
  xs: CssLength;
  /** Larger than xs smaller than md */
  sm: CssLength;
  /** Default border radius */
  md: CssLength;
  /** Larger than md smaller than xl */
  lg: CssLength;
  /** Largest border radius */
  xl: CssLength;
  /** When the element has to be pill shaped */
  pill: CssLength;
}
export type BorderRadiusToken = keyof BorderRadiusTokens;
export type GapToken =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 10
  | 12
  | 14
  | 16
  | 20
  | 24
  | 32;
export type GapTokens = Record<GapToken, CssLength>;

export interface FontFamilyTokens {
  /** Font family for headers */
  h?: string;
  /** Font family for paragraphs */
  p?: string;
  /** Font family for code */
  c?: string;
}
export type FontFamilyToken = keyof FontFamilyTokens;

export interface FontSizeStaticTokens {
  /** Fixed font size (0.75rem) */
  xs: CssLength;
  /** Fixed font size (0.875rem) */
  sm: CssLength;
  /** Fixed font size (1rem) */
  md: CssLength;
  /** Fixed font size (1.125rem) */
  lg: CssLength;
  /** Fixed font size (1.25rem) */
  xl: CssLength;
  /** Fixed font size (1.5rem) */
  xl2: CssLength;
  /** Fixed font size (1.875rem) */
  xl3: CssLength;
  /** Fixed font size (2.25rem) */
  xl4: CssLength;
  /** Fixed font size (3rem) */
  xl5: CssLength;
  /** Fixed font size (3.75rem) */
  xl6: CssLength;
  /** Fixed font size (4.5rem) */
  xl7: CssLength;
  /** Fixed font size (6rem) */
  xl8: CssLength;
  /** Fixed font size (8rem) */
  xl9: CssLength;
}
export type FontSizeStaticToken = keyof FontSizeStaticTokens;
export interface FontSizeResponsiveTokens {
  /** Responsive size meant to use for image captions and other minute texts */
  caption: CssLength;
  /** Responsive size meant for code blocks */
  code: CssLength;
  /** Responsive size smaller than body, meant for supporting body text */
  body2: CssLength;
  /** Responsive size meant for regular body text */
  body: CssLength;
  /** Responsive size meant for subtitles */
  subtitle: CssLength;
  /** Responsive size for h6 headings */
  h6: CssLength;
  /** Responsive size for h5 headings */
  h5: CssLength;
  /** Responsive size for h4 headings */
  h4: CssLength;
  /** Responsive size for h3 headings */
  h3: CssLength;
  /** Responsive size for h2 headings (20 → 30) */
  h2: CssLength;
  /** Responsive size for h1 headings (24 → 36) */
  h1: CssLength;
  /** Responsive size for display headings, larger than h1 */
  display: CssLength;
  /** Responsive size for the largest headline, larger than display */
  hero: CssLength;
}
export type FontSizeResponsiveToken = keyof FontSizeResponsiveTokens;

export interface FontSizeTokens
  extends FontSizeResponsiveTokens,
    FontSizeStaticTokens {}
export type FontSizeToken = keyof FontSizeTokens;
export interface LineHeightTokens {
  /** Line height of 1 */
  none: number;
  /** Line height of 1.25 */
  tight: number;
  /** Line height of 1.375 */
  snug: number;
  /** Line height of 1.5 */
  normal: number;
  /** Line height of 1.625 */
  relaxed: number;
  /** Line height of 2 */
  loose: number;
}
export interface TransitionTokens {
  /** Timing function (cubic-bezier) */
  tf: string;
  /** Default duration */
  time: string;
  /** Slow duration */
  timeSlow: string;
  /** Fast duration */
  timeFast: string;
}
export interface BlurTokens {
  /** Heavy blur radius */
  heavy: CssLength;
  /** Light blur radius */
  light: CssLength;
  /** Blur radius used for gradients */
  gradient: CssLength;
}
export interface ZIndexTokens {
  /** Z-index for the header */
  header: number;
  /** Z-index for drawers */
  drawer: number;
  /** Z-index for modals */
  modal: number;
}
export interface ColorTokens {
  /** Primary brand color */
  primary: CssColor;
  /** Content color on top of primary */
  onPrimary: CssColor;
  /** Container color for primary */
  primaryContainer: CssColor;
  /** Content color on top of primaryContainer */
  onPrimaryContainer: CssColor;
  /** Secondary brand color */
  secondary: CssColor;
  /** Content color on top of secondary */
  onSecondary: CssColor;
  /** Container color for secondary */
  secondaryContainer: CssColor;
  /** Content color on top of secondaryContainer */
  onSecondaryContainer: CssColor;
  /** Tertiary brand color */
  tertiary: CssColor;
  /** Content color on top of tertiary */
  onTertiary: CssColor;
  /** Container color for tertiary */
  tertiaryContainer: CssColor;
  /** Content color on top of tertiaryContainer */
  onTertiaryContainer: CssColor;
  /** Error state color */
  error: CssColor;
  /** Content color on top of error */
  onError: CssColor;
  /** Container color for error */
  errorContainer: CssColor;
  /** Content color on top of errorContainer */
  onErrorContainer: CssColor;
  /** Warning state color */
  warn: CssColor;
  /** Content color on top of warn */
  onWarn: CssColor;
  /** Container color for warn */
  warnContainer: CssColor;
  /** Content color on top of warnContainer */
  onWarnContainer: CssColor;
  /** Success state color */
  success: CssColor;
  /** Content color on top of success */
  onSuccess: CssColor;
  /** Container color for success */
  successContainer: CssColor;
  /** Content color on top of successContainer */
  onSuccessContainer: CssColor;
  /** Page background color */
  background: CssColor;
  /** Content color on top of background */
  onBackground: CssColor;
  /** Muted content color on top of background */
  onBackgroundLow: CssColor;
  /** Default surface color */
  surface: CssColor;
  /** Content color on top of surface */
  onSurface: CssColor;
  /** Surface color one step above surface */
  surfaceHigh: CssColor;
  /** Highest elevation surface color */
  surfaceHighest: CssColor;
  /** Dimmed surface color */
  surfaceDim: CssColor;
  /** Bright surface color */
  surfaceBright: CssColor;
  /** Semi-transparent surface color for inputs */
  inputSurface: CssColor;
  /** Primary at 20% opacity */
  primaryAlpha: CssColor;
  /** Secondary at 20% opacity */
  secondaryAlpha: CssColor;
  /** Tertiary at 20% opacity */
  tertiaryAlpha: CssColor;
  /** Error at 20% opacity */
  errorAlpha: CssColor;
  /** Warn at 20% opacity */
  warnAlpha: CssColor;
  /** Success at 20% opacity */
  successAlpha: CssColor;
  /** Color for outlines and borders */
  outline: CssColor;
  /** Color for shadows */
  shadow: CssColor;
  /** Color for modal/drawer scrims */
  scrim: CssColor;
  /** Color for focus rings */
  focus: CssColor;
}
export type ColorToken = keyof ColorTokens;

export interface GlobalCssVars {
  /** Theme colors, values change with the active theme and contrast mode */
  color: ColorTokens;
  /** The different spacing values  */
  gap: GapTokens;
  /** The different Border Radii' available to use */
  br: BorderRadiusTokens;
  /** Font families */
  font: FontFamilyTokens;
  /** Font sizes */
  fs: FontSizeStaticTokens & FontSizeResponsiveTokens;
  /** Line heights (unitless multipliers) */
  lh: LineHeightTokens;
  /** Animation values */
  transition: TransitionTokens;
  /** Blur radii */
  blur: BlurTokens;
  /** Z-index layers */
  zi: ZIndexTokens;
  /** Miscellaneous values */
  misc: {
    /** Width of a single column in the 12 column grid */
    columnGridSize: CssLength;
    /** Default border width */
    borderWidth: CssLength;
    /** Stroke width applied to lucide icons */
    iconStrokeWidth: CssLength;
    /** Golden ratio */
    gr: 1.618;
    /** Focus ring shorthand (width, style and color) */
    focusRing: string;
    /** Size of the pointer light effect */
    pointerLightSize: CssLength;
    /** Height of the main Header in the page */
    headerHeight: CssLength;
    /** Height of any other secondary headers that is not the main header */
    headerSecondaryHeight: CssLength;
  };
}
export type SizeToken = "full";

/** Props that control the size of the box */
export type SizeStyleProps = {
  /** Minimum width, numbers are `px` `min-width` */
  minWidth?: WithCSSProperties<SizeToken, "minWidth">;
  /** Width, numbers are `px` `width` */
  width?: WithCSSProperties<SizeToken, "width">;
  /** Maximum width, numbers are `px` `max-width` */
  maxWidth?: WithCSSProperties<SizeToken, "maxWidth">;
  /** Minimum height, numbers are `px` `min-height` */
  minHeight?: WithCSSProperties<SizeToken, "minHeight">;
  /** Height, numbers are `px` `height` */
  height?: WithCSSProperties<SizeToken, "height">;
  /** Maximum height, numbers are `px` `max-height` */
  maxHeight?: WithCSSProperties<SizeToken, "maxHeight">;

  /** Alias for `minWidth` */
  minw?: WithCSSProperties<SizeToken, "minWidth">;
  /** Alias for `width` */
  w?: WithCSSProperties<SizeToken, "width">;
  /** Alias for `maxWidth` */
  maxw?: WithCSSProperties<SizeToken, "maxWidth">;
  /** Alias for `minHeight` */
  minh?: WithCSSProperties<SizeToken, "minHeight">;
  /** Alias for `height` */
  h?: WithCSSProperties<SizeToken, "height">;
  /** Alias for `maxHeight` */
  maxh?: WithCSSProperties<SizeToken, "maxHeight">;
};
/** Props that control the font of the box */
export type FontStyleProps = {
  /** Font size, a font size token name or any CSS value, numbers are `px` `font-size` */
  fontSize?: FontSizeToken | CSSProperties["fontSize"];
  /** Font family, a font family token name or any CSS value `font-family` */
  fontFamily?: keyof FontFamilyTokens | CSSProperties["fontFamily"];
  /** Font weight `font-weight` */
  fontWeight?: CSSProperties["fontWeight"];
  /** Alias for `fontSize` */
  fs?: FontSizeToken | CSSProperties["fontSize"];
  /** Alias for `fontFamily` */
  ff?: keyof FontFamilyTokens | CSSProperties["fontFamily"];
  /** Alias for `fontWeight` */
  fw?: CSSProperties["fontWeight"];
};
/** Props that control the background of the box*/
export type BackgroundStyleProps = {
  /** Background of the box, a color token name or any CSS value `background` */
  background?: keyof ColorTokens | CSSProperties["background"];
  /** Alias for `background` */
  bg?: keyof ColorTokens | CSSProperties["background"];
};

/** Props that control the text color of the box*/
export type ColorStyleProps = {
  /** Text color, a color token name or any CSS color `color` */
  color?: keyof ColorTokens | CssColor;
};

/** Props that control the border radius of the box*/
export type BorderRadiiStyleProps = {
  /** Border radii for all the corners `border-radius` */
  borderRadius?: keyof BorderRadiusTokens | CSSProperties["borderRadius"];
  /** Border radii for top-left corners `border-radius-top-left` */
  borderRadiusTopLeft?:
    | keyof BorderRadiusTokens
    | CSSProperties["borderTopLeftRadius"];
  /** Border radii for top-right corners `border-radius-top-right` */
  borderRadiusTopRight?:
    | keyof BorderRadiusTokens
    | CSSProperties["borderTopRightRadius"];
  /** Border radii for bottom-right corners `border-radius-bottom-right` */
  borderRadiusBottomRight?:
    | keyof BorderRadiusTokens
    | CSSProperties["borderBottomRightRadius"];
  /** Border radii for bottom-left corners `border-radius-bottom-left` */
  borderRadiusBottomLeft?:
    | keyof BorderRadiusTokens
    | CSSProperties["borderBottomLeftRadius"];

  /** Alias for `borderRadius` */
  br?: keyof BorderRadiusTokens | CSSProperties["borderRadius"];
  /** Alias for `borderRadiusTopLeft` */
  brtl?: keyof BorderRadiusTokens | CSSProperties["borderTopLeftRadius"];
  /** Alias for `borderRadiusTopRight` */
  brtr?: keyof BorderRadiusTokens | CSSProperties["borderTopRightRadius"];
  /** Alias for `borderRadiusBottomRight` */
  brbr?: keyof BorderRadiusTokens | CSSProperties["borderBottomRightRadius"];
  /** Alias for `borderRadiusBottomLeft` */
  brbl?: keyof BorderRadiusTokens | CSSProperties["borderBottomLeftRadius"];
};

/** Props that control the space between child items `gap`, `row-gap`, `column-gap`*/
export type GapStyleProps = {
  /** Space between rows and columns, one or two values `gap`*/
  gap?: CSSProperties["gap"];
  /** Space between rows `row-gap`*/
  rowGap?: CSSProperties["rowGap"];
  /** Space between columns `column-gap`*/
  columnGap?: CSSProperties["columnGap"];
  /** Alias for `gap` */
  g?: CSSProperties["gap"];
  /** Alias for `columnGap`, the vertical gap */
  gy?: CSSProperties["rowGap"];
  /** Alias for `rowGap`, the horizontal gap */
  gx?: CSSProperties["columnGap"];
};

/** Props that control the space outside the element `margin`*/
export type MarginStyleProps = {
  /** Space outside all four sides, one to four values `margin`*/
  margin?: GapToken | CSSProperties["margin"];
  /** Space outside the block axis, top and bottom `margin-block`*/
  marginBlock?: GapToken | CSSProperties["marginBlock"];
  /** Space outside the inline axis, left and right `margin-inline`*/
  marginInline?: GapToken | CSSProperties["marginInline"];
  /** Space outside the top edge `margin-top`*/
  marginTop?: GapToken | CSSProperties["marginTop"];
  /** Space outside the left edge `margin-left`*/
  marginLeft?: GapToken | CSSProperties["marginLeft"];
  /** Space outside the bottom edge `margin-bottom`*/
  marginBottom?: GapToken | CSSProperties["marginBottom"];
  /** Space outside the right edge `margin-right`*/
  marginRight?: GapToken | CSSProperties["marginRight"];

  /** Alias for `margin` */
  m?: GapToken | CSSProperties["margin"];
  /** Alias for `marginBlock`, the vertical margin */
  my?: GapToken | CSSProperties["marginBlock"];
  /** Alias for `marginInline`, the horizontal margin */
  mx?: GapToken | CSSProperties["marginInline"];
  /** Alias for `marginTop` */
  mt?: GapToken | CSSProperties["marginTop"];
  /** Alias for `marginLeft` */
  ml?: GapToken | CSSProperties["marginLeft"];
  /** Alias for `marginBottom` */
  mb?: GapToken | CSSProperties["marginBottom"];
  /** Alias for `marginRight` */
  mr?: GapToken | CSSProperties["marginRight"];
};

/** Props that control the space inside the element `padding`*/
export type PaddingStyleProps = {
  /** Space inside all four sides, one to four values `padding`*/
  padding?: GapToken | CSSProperties["padding"];
  /** Space inside the block axis, top and bottom `padding-block`*/
  paddingBlock?: GapToken | CSSProperties["paddingBlock"];
  /** Space inside the inline axis, left and right `padding-inline`*/
  paddingInline?: GapToken | CSSProperties["paddingInline"];
  /** Space inside the top edge `padding-top`*/
  paddingTop?: GapToken | CSSProperties["paddingTop"];
  /** Space inside the left edge `padding-left`*/
  paddingLeft?: GapToken | CSSProperties["paddingLeft"];
  /** Space inside the bottom edge `padding-bottom`*/
  paddingBottom?: GapToken | CSSProperties["paddingBottom"];
  /** Space inside the right edge `padding-right`*/
  paddingRight?: GapToken | CSSProperties["paddingRight"];

  /** Alias for `padding` */
  p?: GapToken | CSSProperties["padding"];
  /** Alias for `paddingBlock`, the vertical padding */
  py?: GapToken | CSSProperties["paddingBlock"];
  /** Alias for `paddingInline`, the horizontal padding */
  px?: GapToken | CSSProperties["paddingInline"];
  /** Alias for `paddingTop` */
  pt?: GapToken | CSSProperties["paddingTop"];
  /** Alias for `paddingLeft` */
  pl?: GapToken | CSSProperties["paddingLeft"];
  /** Alias for `paddingBottom` */
  pb?: GapToken | CSSProperties["paddingBottom"];
  /** Alias for `paddingRight` */
  pr?: GapToken | CSSProperties["paddingRight"];
};

export interface UseGlobalStylesOptions {
  /** When set to true the computed values are returned instead of the `var(--x)` string */
  compute?: boolean;
}

export type GlobalCssVarsGroup = Record<
  keyof GlobalCssVars,
  {
    prefix: string;
    numeric?: boolean;
    /** Restricts the group to these keys, any other key resolves to `undefined` */
    keys?: string[];
  }
>;
