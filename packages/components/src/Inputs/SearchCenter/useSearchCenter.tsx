import { useDisclosure } from "@cubicsui/hooks";
import type { RequireKeys } from "@cubicsui/types";
import { onShortcut } from "@cubicsui/utils";
import {
  type ChangeEvent,
  type FocusEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  SearchCenterProps,
  UseSearchCenterReturn,
} from "./SearchCenter.types";

export function useSearchCenter<T extends object = object>(
  props: RequireKeys<SearchCenterProps<T>, "onNavigate">,
): UseSearchCenterReturn {
  const {
    onDialogOpen,
    onDialogClose,
    onKeyDown,
    onNavigate,
    onChange,
    onBlur,
    shortcutKey,
    hits,
    value,
  } = props;
  const { open, handleClose, handleOpen } = useDisclosure();
  const [internalQuery, setInternalQuery] = useState(String(value ?? ""));
  const query = (value !== undefined ? String(value) : internalQuery).trim();
  const noHits = hits.length == 0;
  const [activeIndex, setActiveIndex] = useState(-1);
  const listRef = useRef<HTMLUListElement>(null);

  function handleDialogOpen(): void {
    if (open) return;
    handleOpen();
    onDialogOpen?.();
  }
  function handleDialogClose(): void {
    if (!open) return;
    handleClose();
    onDialogClose?.();
    setInternalQuery("");
  }
  function handleInternalQuery(e: ChangeEvent<HTMLInputElement>): void {
    onChange?.(e);
    setInternalQuery(e.target.value);
  }
  function handleInputBlur(e: FocusEvent<HTMLInputElement>): void {
    onBlur?.(e);
    setActiveIndex(-1);
  }
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    onKeyDown?.(e);
    if (e.defaultPrevented || hits.length === 0) return;
    onShortcut(e, "ArrowDown", () =>
      setActiveIndex((i) => Math.min(i + 1, hits.length - 1)),
    );
    onShortcut(e, "ArrowUp", () => setActiveIndex((i) => Math.max(i - 1, -1)));
    onShortcut(
      e,
      "Enter",
      () => {
        if (activeIndex < 0) return;
        e.preventDefault();
        listRef.current
          ?.querySelector<HTMLElement>('[data-active="true"]')
          ?.click();
      },
      // Only prevent default when a hit is active, handled inside the callback
      { preventDefault: false },
    );
  }
  // Close the dialog, then navigate so the framework or browser can handle the href
  function handleHitClick(e: MouseEvent<HTMLElement>): void {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
    if (!a || a.target === "_blank") return;
    // let ctrl/cmd/shift/middle-click open in a new tab as usual
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation(); // capture phase: stops <Link> from client-routing
    const href = a.getAttribute("href") ?? a.href;
    handleDialogClose();
    setInternalQuery("");
    // wait for the modal to close, an open modal makes the page inert
    setTimeout(() => onNavigate(href), 0);
  }
  // Reset the highlighted hit whenever the query changes
  useEffect(() => {
    setActiveIndex(-1);
  }, [open, internalQuery]);

  // Keep the active hit visible while navigating
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>('[data-active="true"]')
      ?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [activeIndex]);

  // Global Ctrl/Cmd+K shortcut
  useEffect(() => {
    function onGlobalKeyDown(e: KeyboardEvent) {
      if (!shortcutKey) return;
      onShortcut(e, shortcutKey, handleDialogOpen, {
        preventDefault: true,
      });
    }
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [open]);

  return {
    open,
    query,
    noHits,
    listRef,
    activeIndex,
    handleDialogOpen,
    handleDialogClose,
    handleInternalQuery,
    handleInputBlur,
    handleHitClick,
    handleKeyDown,
  };
}
