import type {
  AnchorLike,
  Point2D,
  PolymorphicComponentProps,
  PositionString,
  RequireKeys,
} from "@cubicsui/types";
import type { SafePositionOptions } from "@cubicsui/utils";
import type { ElementType, RefObject } from "react";

export interface UsePopoverReturn {
  popoverRef: RefObject<HTMLDivElement | null>;
  uncontrolled: boolean;
  position?: Point2D;
  width?: number;
  mounted: boolean;
}

export interface PopoverBaseProps extends SafePositionOptions {
  /** Runs when popover closes */
  onClose?: () => void;
  /** Origin of where the popover should animate out from
   * @default "top center" */
  transformOrigin?: PositionString;
  /** Makes the popover be the width of the anchor instead of getting its width set by the content */
  anchorWidth?: boolean;
  /** Doesnt use a portal to render but renders in place instead */
  disablePortal?: boolean;
  /** Removes the node from the dom when `open={false}` */
  unmountOnExit?: boolean;
  /** Controls the open state, required for `unmountOnExit` to work, you can pass `open` from `useAnchorElement` here */
  open?: boolean;
  /** The element or virtual anchor the popover is positioned against */
  anchorEl?: AnchorLike | null;
  /** Pass the id that was set in the triggers `popoverTarget` attribute */
  id?: string;
}

export interface PopoverControlledProps extends PopoverBaseProps {
  open: boolean;
  anchorEl: AnchorLike | null;
}

export interface PopoverUncontrolledProps extends PopoverBaseProps {
  id: string;
  open?: never;
  anchorEl?: never;
}

/**
 * Props for the `<Popover/>` component. A popover is either **controlled** or **uncontrolled**,
 * and the props you pass decide which one you get:
 * @template C - The element rendered as the popover root
 * @default "div"
 */
export type PopoverProps<C extends ElementType = "div"> =
  PolymorphicComponentProps<
    C,
    PopoverControlledProps | PopoverUncontrolledProps
  >;

export type UsePopoverProps = RequireKeys<
  PopoverBaseProps,
  "positionArea" | "offset" | "viewportPadding" | "transformOrigin"
>;
