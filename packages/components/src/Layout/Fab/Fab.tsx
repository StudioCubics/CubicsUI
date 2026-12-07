"use client";

import { type ReactElement, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { FabProps } from "./Fab.types";
import {
  acquireCorner,
  getServerSlot,
  getSlot,
  releaseCorner,
  subscribe,
} from "./Fab.utils";

export function Fab(props: FabProps): ReactElement | null {
  const { position = "bottom right", children } = props;

  const slot = useSyncExternalStore(
    subscribe,
    () => getSlot(position),
    getServerSlot,
  );

  useEffect(() => {
    acquireCorner(position);
    return () => releaseCorner(position);
  }, [position]);

  return slot ? createPortal(children, slot) : null;
}
