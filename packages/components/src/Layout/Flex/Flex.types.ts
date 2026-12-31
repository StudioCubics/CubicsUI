import type { PolymorphicComponentProps } from "@cubicsui/types";

import type { CSSProperties, ElementType } from "react";
import type { BoxBaseProps } from "../Box/Box.types";

export interface FlexBaseProps extends BoxBaseProps {
  /** Makes the flexbox direction column, there is no row as row is default*/
  column?: boolean;
  /** Uses `display: inline-flex` instead of `display: flex` when set to true. */
  inline?: boolean;
  /** Center the content inside the flexbox in both axis */
  centerContent?: boolean;
  /** Main axis alignment `justify-content`*/
  justify?: CSSProperties["justifyContent"];
  /** Cross axis alignment of wrapped lines `align-content`*/
  alignContent?: CSSProperties["alignContent"];
  /** Cross axis alignment of this item, overrides the parent's `align` `align-self`*/
  alignSelf?: CSSProperties["alignSelf"];
  /** Cross axis alignment `align-items`*/
  align?: CSSProperties["alignItems"];
  /** Visual order of the item among its siblings `order`*/
  order?: CSSProperties["order"];
  /** Shorthand for `grow`, `shrink` and `basis` `flex`*/
  flex?: CSSProperties["flex"];
  /** Initial size of the item before growing or shrinking `flex-basis`*/
  basis?: CSSProperties["flexBasis"];
  /** How much the item shrinks when space is limited `flex-shrink`*/
  shrink?: CSSProperties["flexShrink"];
  /** How much the item grows to fill free space `flex-grow`*/
  grow?: CSSProperties["flexGrow"];
  /** Shorthand for `diection` and `wrap` flex-flow*/
  flow?: CSSProperties["flexFlow"];
  /** Direction the items will flow `flex-direction`*/
  direction?: CSSProperties["flexDirection"];
  /** How the items will wrap when there is no space `flex-wrap`*/
  wrap?: boolean | CSSProperties["flexWrap"];
}

export type FlexProps<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, FlexBaseProps>;
