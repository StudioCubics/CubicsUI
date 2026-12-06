import type { CssColor, PolymorphicComponentProps } from "@cubicsui/types";
import type { CSSProperties, ElementType } from "react";
import type {
  BorderRadiusTokens,
  ColorTokens,
  FontFamilyTokens,
  FontSizeToken,
  GapToken,
} from "../../Globals/GlobalCssVars/GlobalCssVars.types";

/** Props that control the size of the box */
export type SizeStyleProps = {
  /** Minimum width, numbers are `px` `min-width` */
  minWidth?: CSSProperties["minWidth"];
  /** Width, numbers are `px` `width` */
  width?: CSSProperties["width"];
  /** Maximum width, numbers are `px` `max-width` */
  maxWidth?: CSSProperties["maxWidth"];
  /** Minimum height, numbers are `px` `min-height` */
  minHeight?: CSSProperties["minHeight"];
  /** Height, numbers are `px` `height` */
  height?: CSSProperties["height"];
  /** Maximum height, numbers are `px` `max-height` */
  maxHeight?: CSSProperties["maxHeight"];

  /** Alias for `minWidth` */
  minw?: CSSProperties["minWidth"];
  /** Alias for `width` */
  w?: CSSProperties["width"];
  /** Alias for `maxWidth` */
  maxw?: CSSProperties["maxWidth"];
  /** Alias for `minHeight` */
  minh?: CSSProperties["minHeight"];
  /** Alias for `height` */
  h?: CSSProperties["height"];
  /** Alias for `maxHeight` */
  maxh?: CSSProperties["maxHeight"];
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

export interface BoxBaseProps
  extends
    SizeStyleProps,
    FontStyleProps,
    BackgroundStyleProps,
    ColorStyleProps,
    BorderRadiiStyleProps,
    GapStyleProps,
    MarginStyleProps,
    PaddingStyleProps {}

/** Props of `Box`, merged with the props of the element set by `as`, defaults to a `<div/>` */
export type BoxProps<C extends ElementType = "div"> = PolymorphicComponentProps<
  C,
  BoxBaseProps
>;
export type SpacingPropName = keyof BoxBaseProps;
