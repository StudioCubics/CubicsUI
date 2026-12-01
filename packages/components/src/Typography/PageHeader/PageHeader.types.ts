import type { ComponentProps, ReactNode } from "react";

/** These are the only tags allowed by the PageHeader */
type AllowedTags = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface PageHeaderProps extends Omit<
  ComponentProps<"header">,
  "title"
> {
  children?: never;
  /** Anything that can be placed inside a heading tag */
  title?: ReactNode;
  /** The tag of the title
   * @default "h1"
   */
  as?: AllowedTags;
  /** A description for the Page rendered inside a `<p/>`*/
  desc?: ReactNode;
  /** Action components that will be rendered to the top-right of the header in a `<div/>` @example actions={<CloseButton relative />} */
  actions?: ReactNode;

  /** Slotprops of the Page header component {@link PageHeaderSlotProps}*/
  slotProps?: PageHeaderSlotProps;
}

/**
 * The slots are of this shapes
 * ```
 * root
 *   |title <h1/>
 *   |   |{title}
 *   |desc <p/>
 *   |   |{desc}
 *   |action <div/>
 *   |   |{action}
 * ```
 */
export interface PageHeaderSlotProps {
  /** The {@link AllowedTag} wrapping the title  */
  title?: ComponentProps<AllowedTags>;
  actions?: ComponentProps<"div">;
  desc?: ComponentProps<"div">;
}
