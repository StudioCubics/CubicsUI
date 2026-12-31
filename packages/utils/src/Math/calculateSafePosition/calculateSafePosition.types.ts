import type { PositionString } from "@cubicsui/types";

export interface SafePositionOptions {
  /** The area around the anchor where the popover should be positioned
   * @default "bottom center" */
  positionArea?: PositionString;
  /** The offset between the anchor and the element, e.g. to make room for an arrow
   * @default 0 */
  offset?: number;
  /** The minimum distance kept between the element and the viewport edges
   * @default 0 */
  viewportPadding?: number;
}
