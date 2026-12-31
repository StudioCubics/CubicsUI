"use client";

import { cn } from "@cubicsui/utils";
import type { ReactElement } from "react";
import { useSidebarLayout } from "../SidebarLayout";
import type { SidebarHeaderProps } from "../SidebarLayout.types";
import styles from "./SidebarHeader.module.css";
import { SidebarToggle } from "./SidebarToggle";

export function SidebarHeader(props: SidebarHeaderProps): ReactElement {
  const {
    title,
    sidebarToggle = <SidebarToggle />,
    className,
    ...rest
  } = props;
  const { sidebarOpen, closesTo, side } = useSidebarLayout();
  return (
    <div
      {...rest}
      suppressHydrationWarning
      data-slot={"sidebar-header"}
      data-open={sidebarOpen}
      className={cn(
        className,
        styles.root,
        closesTo && styles[`closesTo_${closesTo}`],
        side && styles[`side_${side}`],
      )}
    >
      {title && <span className={cn(styles.title)}>{title}</span>}
      {sidebarToggle && (
        <span className={cn(styles.sidebarToggle)}>{sidebarToggle}</span>
      )}
    </div>
  );
}
