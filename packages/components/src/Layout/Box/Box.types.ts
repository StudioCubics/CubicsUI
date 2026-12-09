import type { PolymorphicComponentProps } from "@cubicsui/types";
import type { ElementType } from "react";
import type {
  BackgroundStyleProps,
  BorderRadiiStyleProps,
  ColorStyleProps,
  FontStyleProps,
  GapStyleProps,
  MarginStyleProps,
  PaddingStyleProps,
  SizeStyleProps,
} from "../../Globals/GlobalCssVars/GlobalCssVars.types";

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
