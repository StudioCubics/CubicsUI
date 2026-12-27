import {
  type ColorFormat,
  colorCoordsConverter,
  cssColorParser,
} from "@cubicsui/colors";
import { rgbToHsv } from "@cubicsui/colors/converters";
import { hexFormat, hsvFormat, rgbFormat } from "@cubicsui/colors/format";
import type {
  KeyboardEventKeyValue,
  Point2D,
  Vector3DA,
} from "@cubicsui/types";
import { clamp, onShortcut } from "@cubicsui/utils";
import type { KeyboardEvent, PointerEvent, RefObject } from "react";
import type { ResolvedColorPickerProps } from "./ColorPicker.types";

export const defaultColorFormats: ColorFormat[] = [
  rgbFormat,
  hsvFormat,
  hexFormat,
];

export const COLOR_PICKER_DEFAULTS: ResolvedColorPickerProps = {
  alpha: false,
  formats: defaultColorFormats,
  formatOptions: {},
};

/** Initial picker state from an optional CSS color, falls back to red */
export function getInitialColor(
  defaultColor?: string,
  withAlpha = false,
): {
  rgb: Vector3DA;
  alpha: number;
  hue: number;
  sv: Point2D;
} {
  let rgb: Vector3DA = [1, 0, 0]; // red
  let a = 1;
  if (defaultColor) {
    try {
      const parsed = cssColorParser(defaultColor);
      const [r, g, b] = colorCoordsConverter(parsed, "srgb");
      rgb = [clamp(0, r ?? 0, 1), clamp(0, g ?? 0, 1), clamp(0, b ?? 0, 1)];
      a = parsed.alpha ?? 1;
    } catch {
      // invalid color, keep red
    }
  }
  const [h, s, v] = rgbToHsv(rgb);
  return {
    rgb,
    alpha: withAlpha ? a : 1, // alpha is ignored when the bar is disabled
    hue: (h ?? 0) / 360, // achromatic colors have a null hue
    sv: { x: s ?? 0, y: 1 - (v ?? 1) },
  };
}

/** Draws the saturation value box given the hue and canvas element*/
export function drawSvBox(hue: number, canvas: HTMLCanvasElement | null): void {
  if (hue < 0 || hue > 360 || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;

  // Base hue fill
  ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
  ctx.fillRect(0, 0, width, height);

  // Horizontal white gradient (Saturation: 0% left -> 100% right)
  const satGrad = ctx.createLinearGradient(0.5, 0, width - 0.5, 0);
  satGrad.addColorStop(0, "#ffff");
  satGrad.addColorStop(1, "#fff0");
  ctx.fillStyle = satGrad;
  ctx.fillRect(0, 0, width, height);

  // Vertical black gradient (Value: 100% top -> 0% bottom)
  const valGrad = ctx.createLinearGradient(0, 0.5, 0, height - 0.5);
  valGrad.addColorStop(0, "#0000");
  valGrad.addColorStop(1, "#000f");
  ctx.fillStyle = valGrad;
  ctx.fillRect(0, 0, width, height);
}

export function drawHueBar(canvas: HTMLCanvasElement | null): void {
  if (!canvas) return;
  const hueCtx = canvas.getContext("2d");
  if (!hueCtx) return;
  const { width, height } = canvas;
  const grad = hueCtx.createLinearGradient(0, 0, width, 0);
  const stops = ["#f00", "#ff0", "#0f0", "#0ff", "#00f", "#f0f", "#f00"];
  stops.forEach((color, i) => grad.addColorStop(i / (stops.length - 1), color));
  hueCtx.fillStyle = grad;
  hueCtx.fillRect(0, 0, width, height);
}

/** Draws the alpha bar: a checkerboard with a transparent -> color gradient over it */
export function drawAlphaBar(
  canvas: HTMLCanvasElement | null,
  [r, g, b]: Vector3DA,
): void {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  drawCheckerboard(canvas);
  // Transparent (left) -> opaque color (right)
  const color = `${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}`;
  const grad = ctx.createLinearGradient(0.5, 0, width - 0.5, 0);
  grad.addColorStop(0, `rgba(${color}, 0)`);
  grad.addColorStop(1, `rgba(${color}, 1)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

/** Draws the resulting color in the canvas, over a checkerboard when alpha is below 1 */
export function drawColorResultBox(
  canvas: HTMLCanvasElement | null,
  [r, g, b]: Vector3DA,
  alpha = 1,
): void {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  drawCheckerboard(canvas);
  ctx.fillStyle = `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${alpha})`;
  ctx.fillRect(0, 0, width, height);
}

function drawCheckerboard(canvas: HTMLCanvasElement) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  // Checkerboard
  const size = Math.max(4, Math.round(width / 8));
  for (let y = 0; y * size < height; y++) {
    for (let x = 0; x * size < width; x++) {
      ctx.fillStyle = (x + y) % 2 ? "#ccc" : "#fff";
      ctx.fillRect(x * size, y * size, size, size);
    }
  }
}
/** Runs `move(step)` for the arrow key, step is 1, or 10 with shift */
export function onArrow(
  e: KeyboardEvent<HTMLSpanElement>,
  key: KeyboardEventKeyValue,
  move: (step: number) => void,
): void {
  onShortcut(e, [key], () => move(1));
  onShortcut(e, [key, "Shift"], () => move(10));
}

export function fractionsFromPointer(e: PointerEvent<HTMLElement>): Point2D {
  const rect = e.currentTarget.getBoundingClientRect();
  return {
    x: clamp(0, (e.clientX - rect.left) / rect.width, 1),
    y: clamp(0, (e.clientY - rect.top) / rect.height, 1),
  };
}

/** Moves a 0-1 value by a percent step, clamped */
export function nudgeCrosshair(
  value: number,
  dir: number,
  step: number,
): number {
  return clamp(0, value + (dir * step) / 100, 1);
}

/** Creates a pointer handler that focuses the crosshair and reports the pointer position as fractions */
export function createPointerHandler(
  crosshair: RefObject<HTMLSpanElement | null>,
  onMove: (x: number, y: number) => void,
) {
  return (e: PointerEvent<HTMLCanvasElement>): void => {
    if (e.type === "pointerdown") {
      e.preventDefault(); // stops the canvas stealing focus on mousedown
      e.currentTarget.setPointerCapture(e.pointerId);
      crosshair.current?.focus();
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return; // not dragging
    const { x, y } = fractionsFromPointer(e);
    onMove(x, y);
  };
}

/** Creates an arrow key handler, 1% per press and 10% with shift. Up/down only when `vertical` */
export function createArrowHandler(
  onMove: (dx: number, dy: number, step: number) => void,
  vertical = false,
) {
  return (e: KeyboardEvent<HTMLSpanElement>): void => {
    onArrow(e, "ArrowLeft", (s) => onMove(-1, 0, s));
    onArrow(e, "ArrowRight", (s) => onMove(1, 0, s));
    if (!vertical) return;
    onArrow(e, "ArrowUp", (s) => onMove(0, -1, s));
    onArrow(e, "ArrowDown", (s) => onMove(0, 1, s));
  };
}
