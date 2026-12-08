import type { PositionStringEdge } from "@cubicsui/types";
import type { ReactNode } from "react";
import type { Root } from "react-dom/client";

export interface FabProps {
  /** The position of the fab */
  position?: PositionStringEdge;
  /** The children of the fab */
  children: ReactNode;
  /** The id of the container will resolve to the document.body if nothing is passed! Make sure the container exists in the dom before the fab so the fab can target it. */
  containerId?: string;
}
export interface FabCorner {
  count: number;
  el: HTMLElement;
  root: Root;
  slot: HTMLElement | null;
}
export interface FabHostState {
  rootEl: HTMLElement;
  corners: Map<PositionStringEdge, FabCorner>;
}
