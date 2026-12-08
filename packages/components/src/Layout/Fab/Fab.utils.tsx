import type { PositionStringCorner } from "@cubicsui/types";
import { createRoot } from "react-dom/client";
import styles from "./Fab.module.css";
import type { FabCorner, FabHostState } from "./Fab.types";

const BODY_KEY = "FabBody";

const hosts = new Map<string, FabHostState>();
const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return (): void => {
    listeners.delete(listener);
  };
}

export const getSlot = (
  position: PositionStringCorner,
  containerId?: string,
): HTMLElement | null =>
  hosts.get(containerId ?? BODY_KEY)?.corners.get(position)?.slot ?? null;

export const getServerSlot = () => null;

function resolveRootContainer(containerId?: string) {
  if (!containerId) return document.body;
  const container = document.getElementById(containerId);
  if (!container) return document.body;
  return container;
}

export function acquireCorner(
  position: PositionStringCorner,
  containerId?: string,
): void {
  const key = containerId ?? BODY_KEY;
  let host = hosts.get(key);
  if (!host) {
    const rootEl = document.createElement("div");
    rootEl.className = styles.root;
    resolveRootContainer(containerId).append(rootEl);
    host = { rootEl, corners: new Map() };
    hosts.set(key, host);
  }

  let corner = host.corners.get(position);
  if (!corner) {
    const el = document.createElement("div");
    el.className = styles.corner;
    el.setAttribute("data-position", position);
    host.rootEl.appendChild(el);

    const root = createRoot(el);
    const created: FabCorner = { count: 0, el, root, slot: null };
    host.corners.set(position, created);
    corner = created;

    root.render(
      <div
        className={styles.slot}
        ref={(node) => {
          created.slot = node;
          listeners.forEach((l) => l());
        }}
      />,
    );
  }
  corner.count++;
}

export function releaseCorner(
  position: PositionStringCorner,
  containerId?: string,
): void {
  const key = containerId ?? BODY_KEY;
  const host = hosts.get(key);
  const corner = host?.corners.get(position);
  if (!host || !corner) return;
  corner.count--;
  if (corner.count > 0) return;

  // Deferred: React can't unmount a root while rendering, and this also
  // survives StrictMode / position changes that re-acquire immediately
  queueMicrotask(() => {
    if (corner.count > 0 || host.corners.get(position) !== corner) return;
    host.corners.delete(position);
    corner.root.unmount();
    corner.el.remove();
    if (!host.corners.size && hosts.get(key) === host) {
      host.rootEl.remove();
      hosts.delete(key);
    }
    listeners.forEach((l) => l());
  });
}
