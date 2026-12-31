"use client";

import { usePersistScrollPosition } from "@cubicsui/hooks";
import type { PolymorphicComponentType } from "@cubicsui/types";
import { cn, mergeRefs } from "@cubicsui/utils";
import type { ElementType, ReactElement } from "react";
import { ContentFlow } from "../ContentFlow/ContentFlow";
import styles from "./PageBody.module.css";
import type { PageBodyBaseProps, PageBodyProps } from "./PageBody.types";

function PageBodyBase<C extends ElementType>(
  props: PageBodyProps<C>,
): ReactElement {
  const {
    as,
    className,
    disablePadding,
    persistScrollPosition,
    scrollTimeline,
    disableItemGap,
    id,
    ref,
    ...rest
  } = props as PageBodyProps<"div">;

  const { containerRef } = usePersistScrollPosition({
    id: id ?? "",
    disabled: !persistScrollPosition,
  });

  return (
    <ContentFlow
      {...rest}
      ref={mergeRefs(ref, containerRef)}
      className={cn(
        className,
        styles.root,
        scrollTimeline && styles.scrollTimeline,
        disablePadding && styles.disablePadding,
        disableItemGap && styles.disableItemGap,
      )}
    />
  );
}

PageBodyBase.displayName = "PageBody";

export const PageBody = PageBodyBase as PolymorphicComponentType<
  PageBodyBaseProps,
  "div"
>;
