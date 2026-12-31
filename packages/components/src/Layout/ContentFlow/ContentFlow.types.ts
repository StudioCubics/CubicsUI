import type { PolymorphicComponentProps } from "@cubicsui/types";
import type { ElementType } from "react";

export interface ContentFlowBaseProps {
  /** Overall size of spacing, contentFlow, itemGaps
   * @default "md"*/
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Removes contentFlow styles */
  disableDefaultStyles?: boolean;
}

export type ContentFlowProps<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, ContentFlowBaseProps>;
