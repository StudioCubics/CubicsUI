import type {
  CssBackgroundValue,
  CssBorderCornerRadiusValue,
  CssBorderRadiusValue,
  CssColor,
  CssFontFamilyValue,
  CssFontSizeValue,
  CssFontWeightValue,
  CssGapValue,
  CssMarginSpace,
  CssMarginValue,
  CssMaxSizeValue,
  CssPaddingValue,
  CssSizeValue,
  CssSpace,
  CssWideKeyword,
  PolymorphicComponentProps,
} from "@cubicsui/types";
import type { ElementType } from "react";
import type {
  BorderRadiusTokens,
  ColorTokens,
  FontFamilyTokens,
  FontSizeResponsiveTokens,
  FontSizeStaticTokens,
} from "../../Globals/GlobalCssVars/GlobalCssVars.types";
/** Props that control the size of the box */
export type SizeStyleProps = {
  /** Minimum width, numbers are `px` `min-width` */
  minWidth?: CssSizeValue;
  /** Width, numbers are `px` `width` */
  width?: CssSizeValue;
  /** Maximum width, numbers are `px` `max-width` */
  maxWidth?: CssMaxSizeValue;
  /** Minimum height, numbers are `px` `min-height` */
  minHeight?: CssSizeValue;
  /** Height, numbers are `px` `height` */
  height?: CssSizeValue;
  /** Maximum height, numbers are `px` `max-height` */
  maxHeight?: CssMaxSizeValue;

  /** Alias for `minWidth` */
  minw?: CssSizeValue;
  /** Alias for `width` */
  w?: CssSizeValue;
  /** Alias for `maxWidth` */
  maxw?: CssMaxSizeValue;
  /** Alias for `minHeight` */
  minh?: CssSizeValue;
  /** Alias for `height` */
  h?: CssSizeValue;
  /** Alias for `maxHeight` */
  maxh?: CssMaxSizeValue;
};

/** Props that control the font of the box */
export type FontStyleProps = {
  /** Font size, a font size token name or any CSS value, numbers are `px` `font-size` */
  fontSize?:
    | keyof FontSizeStaticTokens
    | keyof FontSizeResponsiveTokens
    | CssFontSizeValue;
  /** Font family, a font family token name or any CSS value `font-family` */
  fontFamily?: keyof FontFamilyTokens | CssFontFamilyValue;
  /** Font weight `font-weight` */
  fontWeight?: CssFontWeightValue;
  /** Alias for `fontSize` */
  fs?:
    | keyof FontSizeStaticTokens
    | keyof FontSizeResponsiveTokens
    | CssFontSizeValue;
  /** Alias for `fontFamily` */
  ff?: keyof FontFamilyTokens | CssFontFamilyValue;
  /** Alias for `fontWeight` */
  fw?: CssFontWeightValue;
};
/** Props that control the background of the box*/
export type BackgroundStyleProps = {
  /** Background of the box, a color token name or any CSS value `background` */
  background?: keyof ColorTokens | CssBackgroundValue;
  /** Alias for `background` */
  bg?: keyof ColorTokens | CssBackgroundValue;
};

/** Props that control the text color of the box*/
export type ColorStyleProps = {
  /** Text color, a color token name or any CSS color `color` */
  color?: keyof ColorTokens | CssColor;
};

/** Props that control the border radius of the box*/
export type BorderRadiiStyleProps = {
  /** Border radii for all the corners `border-radius` */
  borderRadius?: keyof BorderRadiusTokens | CssBorderRadiusValue;
  /** Border radii for top-left corners `border-radius-top-left` */
  borderRadiusTopLeft?: keyof BorderRadiusTokens | CssBorderCornerRadiusValue;
  /** Border radii for top-right corners `border-radius-top-right` */
  borderRadiusTopRight?: keyof BorderRadiusTokens | CssBorderCornerRadiusValue;
  /** Border radii for bottom-right corners `border-radius-bottom-right` */
  borderRadiusBottomRight?:
    | keyof BorderRadiusTokens
    | CssBorderCornerRadiusValue;
  /** Border radii for bottom-left corners `border-radius-bottom-left` */
  borderRadiusBottomLeft?:
    | keyof BorderRadiusTokens
    | CssBorderCornerRadiusValue;

  /** Alias for `borderRadius` */
  br?: keyof BorderRadiusTokens | CssBorderRadiusValue;
  /** Alias for `borderRadiusTopLeft` */
  brtl?: keyof BorderRadiusTokens | CssBorderCornerRadiusValue;
  /** Alias for `borderRadiusTopRight` */
  brtr?: keyof BorderRadiusTokens | CssBorderCornerRadiusValue;
  /** Alias for `borderRadiusBottomRight` */
  brbr?: keyof BorderRadiusTokens | CssBorderCornerRadiusValue;
  /** Alias for `borderRadiusBottomLeft` */
  brbl?: keyof BorderRadiusTokens | CssBorderCornerRadiusValue;
};

/** Props that control the space between child items `gap`, `row-gap`, `column-gap`*/
export type GapStyleProps = {
  /** Space between rows and columns, one or two values `gap`*/
  gap?: CssGapValue;
  /** Space between rows `row-gap`*/
  rowGap?: CssSpace;
  /** Space between columns `column-gap`*/
  columnGap?: CssSpace;
  /** Alias for `gap` */
  g?: CssGapValue;
  /** Alias for `columnGap`, the vertical gap */
  gy?: CssSpace;
  /** Alias for `rowGap`, the horizontal gap */
  gx?: CssSpace;
};

/** Props that control the space outside the element `margin`*/
export type MarginStyleProps = {
  /** Space outside all four sides, one to four values `margin`*/
  margin?: CssMarginValue;
  /** Space outside the block axis, top and bottom `margin-block`*/
  marginBlock?: CssMarginValue;
  /** Space outside the inline axis, left and right `margin-inline`*/
  marginInline?: CssMarginValue;
  /** Space outside the top edge `margin-top`*/
  marginTop?: CssMarginSpace | CssWideKeyword;
  /** Space outside the left edge `margin-left`*/
  marginLeft?: CssMarginSpace | CssWideKeyword;
  /** Space outside the bottom edge `margin-bottom`*/
  marginBottom?: CssMarginSpace | CssWideKeyword;
  /** Space outside the right edge `margin-right`*/
  marginRight?: CssMarginSpace | CssWideKeyword;

  /** Alias for `margin` */
  m?: CssMarginValue;
  /** Alias for `marginBlock`, the vertical margin */
  my?: CssMarginValue;
  /** Alias for `marginInline`, the horizontal margin */
  mx?: CssMarginValue;
  /** Alias for `marginTop` */
  mt?: CssMarginSpace | CssWideKeyword;
  /** Alias for `marginLeft` */
  ml?: CssMarginSpace | CssWideKeyword;
  /** Alias for `marginBottom` */
  mb?: CssMarginSpace | CssWideKeyword;
  /** Alias for `marginRight` */
  mr?: CssMarginSpace | CssWideKeyword;
};

/** Props that control the space inside the element `padding`*/
export type PaddingStyleProps = {
  /** Space inside all four sides, one to four values `padding`*/
  padding?: CssPaddingValue;
  /** Space inside the block axis, top and bottom `padding-block`*/
  paddingBlock?: CssPaddingValue;
  /** Space inside the inline axis, left and right `padding-inline`*/
  paddingInline?: CssPaddingValue;
  /** Space inside the top edge `padding-top`*/
  paddingTop?: CssSpace | CssWideKeyword;
  /** Space inside the left edge `padding-left`*/
  paddingLeft?: CssSpace | CssWideKeyword;
  /** Space inside the bottom edge `padding-bottom`*/
  paddingBottom?: CssSpace | CssWideKeyword;
  /** Space inside the right edge `padding-right`*/
  paddingRight?: CssSpace | CssWideKeyword;

  /** Alias for `padding` */
  p?: CssPaddingValue;
  /** Alias for `paddingBlock`, the vertical padding */
  py?: CssPaddingValue;
  /** Alias for `paddingInline`, the horizontal padding */
  px?: CssPaddingValue;
  /** Alias for `paddingTop` */
  pt?: CssSpace | CssWideKeyword;
  /** Alias for `paddingLeft` */
  pl?: CssSpace | CssWideKeyword;
  /** Alias for `paddingBottom` */
  pb?: CssSpace | CssWideKeyword;
  /** Alias for `paddingRight` */
  pr?: CssSpace | CssWideKeyword;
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
