import type {
  UseDisclosureGroupProps,
  UseDisclosureGroupReturn,
} from "@cubicsui/hooks";
import type { DefaultHref, PolymorphicComponentProps } from "@cubicsui/types";
import type {
  ComponentProps,
  CSSProperties,
  ElementType,
  MouseEvent,
  ReactNode,
} from "react";
import type { GlassCardProps } from "../GlassCard/GlassCard";

export type ListElementType = "ul" | "ol";

export interface ListScriptProps extends ComponentProps<"script"> {
  /** The key used to store the collapsed state of the listitems */
  storageKey: string;
}

type ListSharedProps = {
  /** The component to use for the href passed, something like the NextJS Link can be passed
   * @default "a"
   */
  LinkComponent?: ElementType;
  /** The color theme of the list items */
  color?: "primary" | "secondary" | "tertiary" | "error" | "warn" | "success";
  /** The spacing and font size of the list items */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
};

export type ListContextSharedProps = ListSharedProps & {
  /** If the selected state has to be set from the List instead of individually on every ListItem*/
  selectedWhen?: (props: ListItemProps) => boolean;
  /** Type of list to be used for the list and all sublists */
  listType?: CSSProperties["listStyleType"];
};

export type ListContextProps = ListContextSharedProps &
  UseDisclosureGroupReturn;

export interface ListBaseProps {
  /** If ordered is set to true list uses ol instead of ul */
  ordered?: boolean;
  /** The list items or any ReactNode */
  children: ReactNode;
  id?: string;
  renderGlider?: boolean;
  persist?: boolean;
  GliderComponent?: ElementType;
  nonce?: string;
  scriptProps?: ComponentProps<"script">;
  slotProps?: {
    glider?: GlassCardProps;
  };
}
export type ListProps<C extends ListElementType = "ul"> =
  PolymorphicComponentProps<
    C,
    ListContextSharedProps &
      Omit<UseDisclosureGroupProps, "fallbackCollapsed" | "save-only"> &
      ListBaseProps
  >;

// ListItemProps --------------------------------

export type ListItemTypeSeparatorProps = ComponentProps<"hr"> & {
  type: "separator";
};
export type ListItemTypeHeaderProps = ComponentProps<"span"> & {
  type: "header";
  children?: ReactNode;
  /** Wether to render a line as separator or not */
  renderLine?: boolean;
};
export type ListItemTypeItemProps<H extends DefaultHref = DefaultHref> =
  ListSharedProps &
    ComponentProps<"li"> & {
      type?: "item";
      /**Icon at the start of the list item */
      icon?: ReactNode;
      /** Actions at the end of the list item for type collapsible the action is the drop down button */
      actions?: ReactNode;
      /** If the list item should be styled to look disabled */
      disabled?: boolean;
      /** If the list item should be styled to look selected */
      selected?: boolean;
      /** An href can be passed and along with the LinkComponent prop a list item can be made to work like a link */
      href?: H;
      /** Renders only the icon in a square, useful for sidebar shortened */
      onlyIcon?: boolean;
      /** The `onClick` for the root is `onRootClick` as this wont be used as much as `onClick` and that is the actual clickable element */
      onRootClick?: ComponentProps<"li">["onClick"];
      /** The `onClick` is actually put into surface as that is meant to be the main clickable element, to access root's `onClick` use `onRootClick` */
      onClick?: (
        e: MouseEvent<HTMLAnchorElement> | MouseEvent<HTMLDivElement>,
      ) => void;
      /** The node in this renders before the surface */
      beforeSurface?: ReactNode;
      /** The node in this renders after the surface */
      afterSurface?: ReactNode;
      /** Slots available to ListItemTypeItem */
      slotProps?: {
        /** The polymorphic component which can be a `<div/>` or `<a/>` */
        surface?: ComponentProps<"a"> | ComponentProps<"div">;
        /** The `<span/>` containing the icon of the <ListItem/> */
        icon?: ComponentProps<"span">;
        /** The `<span/>` containing the content of the <ListItem/> */
        content?: ComponentProps<"span">;
        /** The `<span/>` containing the dropdownToggle */
        action?: ComponentProps<"span">;
      };
    };
export type ListItemTypeCollapsibleProps<H extends DefaultHref = DefaultHref> =
  Omit<ListItemTypeItemProps<H>, "action" | "type" | "slotProps"> & {
    type: "collapsible";
    /** A unique id in the whole list; used as the Set entry the parent List
     * persists to localStorage, and as the DOM id the expanded script targets */
    id: string;
    /** If the sublist should be expanded initially or not */
    defaultCollapsed?: boolean;
    /** When the sublist is expanded this will fire */
    onCollapsed?: () => void;
    /** Custom drop down icon */
    dropdownIcon?: ReactNode;
    /** The sublist will be ordered `<ol/>` or unordered `<ul/>` */
    ordered?: boolean;
    /** the nested listitems */
    nodes?: ListItemProps<H>[];
    /** Type of list to be used for the sublist */
    listType?: CSSProperties["listStyleType"];
    /** Slots available to ListItemTypeCollapsible */
    slotProps?: ListItemTypeItemProps["slotProps"] & {
      /** The dropdown toggle button */
      dropdownToggle?: ComponentProps<"button">;
      /** The list rendering the nodes its an `<ol/>` because `<ol/>` has more attributes than `<ul/>` */
      sublist?: ComponentProps<"ol">;
    };
  };
/** @template H - This is for making the href types so pathnames can be autocompleted if the types are passed. */
export type ListItemProps<H extends DefaultHref = DefaultHref> =
  | ListItemTypeItemProps<H>
  | ListItemTypeCollapsibleProps<H>
  | ListItemTypeSeparatorProps
  | ListItemTypeHeaderProps;
