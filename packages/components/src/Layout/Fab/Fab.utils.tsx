import type { PositionStringCorner } from "@cubicsui/types";
import { createRoot } from "react-dom/client";
import styles from "./Fab.module.css";
import type { FabCorner } from "./Fab.types";

const corners = new Map<PositionStringCorner, FabCorner>();
const listeners = new Set<() => void>();
let rootEl: HTMLElement | null = null;

function emit() {
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return (): void => {
    listeners.delete(listener);
  };
}

export const getSlot = (position: PositionStringCorner): HTMLElement | null =>
  corners.get(position)?.slot ?? null;

export const getServerSlot = () => null;

export function acquireCorner(position: PositionStringCorner): void {
  let corner = corners.get(position);
  if (!corner) {
    if (!rootEl) {
      rootEl = document.createElement("div");
      rootEl.className = styles.root;
      document.body.appendChild(rootEl);
    }
    const el = document.createElement("div");
    el.className = styles.corner;
    el.setAttribute("data-position", position);
    rootEl.appendChild(el);

    const root = createRoot(el);
    const created: FabCorner = { count: 0, el, root, slot: null };
    corners.set(position, created);
    corner = created;

    root.render(
      <div
        className={styles.slot}
        ref={(node) => {
          created.slot = node;
          emit();
        }}
      />,
    );
  }
  corner.count++;
}

export function releaseCorner(position: PositionStringCorner): void {
  const corner = corners.get(position);
  if (!corner) return;
  corner.count--;
  if (corner.count > 0) return;

  // Deferred: React can't unmount a root while rendering, and this also
  // survives StrictMode / position changes that re-acquire immediately
  queueMicrotask(() => {
    if (corner.count > 0 || corners.get(position) !== corner) return;
    corners.delete(position);
    corner.root.unmount();
    corner.el.remove();
    if (!corners.size && rootEl) {
      rootEl.remove();
      rootEl = null;
    }
    emit();
  });
}
