import type { HeadingElementType } from "@cubicsui/types";
import type { ComponentProps, ReactNode } from "react";

export interface PageHeaderProps extends Omit<
  ComponentProps<"header">,
  "title"
> {
  children?: never;
  /** Anything that can be placed inside a heading tag */
  title?: ReactNode;
  /** The tag of the title @default "h1" */
  as?: HeadingElementType;
  /** A description for the Page rendered inside a `<p/>`*/
  desc?: ReactNode;
  /** Action components that will be rendered to the top-right of the header in a `<div/>` 
   * @example 
   * ```tsx 
   * actions={<CloseButton relative />} 
   * ```
   */
  actions?: ReactNode;
  /** The slotProps for the `<PageHeader/>` component {@link PageHeaderSlotProps}
   * ```
   * root <header/>
   *  ├ title <h1/>
   *  ├    ├ {title}
   *  ├ desc <div/>
   *  ├    ├ {desc}
   *  ├ action <div/>
   *  ├    ├ {action}
   * ```
   */
  slotProps?: PageHeaderSlotProps;
}

/** The slotProps for the `<PageHeader/>` component */
export interface PageHeaderSlotProps {
  /** The {@link HeadingElementType} wrapping the title  */
  title?: ComponentProps<HeadingElementType>;
  /** A flexbox `<div>` containing any action button, datetime etc. you want to have on the right side of the `<PageHeader/>` */
  actions?: ComponentProps<"div">;
  /** A `<div>` containing the desc or subtitle  */
  desc?: ComponentProps<"div">;
}
