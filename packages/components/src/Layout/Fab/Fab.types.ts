import type { PositionStringCorner } from "@cubicsui/types";
import type { ReactNode } from "react";
import type { Root } from "react-dom/client";

export interface FabProps {
  position?: PositionStringCorner;
  children: ReactNode;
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
  corners: Map<PositionStringCorner, FabCorner>;
}
