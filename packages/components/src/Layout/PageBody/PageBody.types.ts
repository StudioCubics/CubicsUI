import type { PersistScrollPositionWithId } from "@cubicsui/hooks";
import type { PolymorphicComponentProps } from "@cubicsui/types";
import type { ElementType } from "react";
import type { ContentFlowBaseProps } from "../ContentFlow/ContentFlow.types";

export type PageBodyBaseProps = PersistScrollPositionWithId &
  ContentFlowBaseProps & {
    /** Removes padding block of root */
    disablePadding?: boolean;
    /** Declares the `--page-scroll` scroll timeline on this element */
    scrollTimeline?: boolean;
    /** Removes `margin-top` from root's children, the children can also have the class `.escapeGap` to   */
    disableItemGap?: boolean;
  };
export type PageBodyProps<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, PageBodyBaseProps>;
