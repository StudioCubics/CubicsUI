"use client";

import { hsvToRgb, rgbToHex, rgbToHsv } from "@cubicsui/colors/converters";
import type { Point2D, Vector3DA } from "@cubicsui/types";
import { useCallback, useRef, useState } from "react";
import type {
  ColorPickerProps,
  UseColorPickerStateReturn,
} from "./ColorPicker.types";
import {
  createArrowHandler,
  createPointerHandler,
  drawAlphaBar,
  drawColorResultBox,
  drawHueBar,
  drawSvBox,
  getInitialColor,
  nudgeCrosshair,
} from "./ColorPicker.utils";

export function useColorPickerState(
  alpha: ColorPickerProps["alpha"],
  defaultColor?: ColorPickerProps["defaultColor"],
  onChange?: ColorPickerProps["onChange"],
): UseColorPickerStateReturn {
  const [init] = useState(() => getInitialColor(defaultColor, alpha));
  const svCanvas = useRef<HTMLCanvasElement>(null);
  const hueCanvas = useRef<HTMLCanvasElement>(null);
  const alphaCanvas = useRef<HTMLCanvasElement>(null);
  const colorResultCanvas = useRef<HTMLCanvasElement>(null);
  const svCrosshair = useRef<HTMLSpanElement>(null);
  const hueCrosshair = useRef<HTMLSpanElement>(null);
  const alphaCrosshair = useRef<HTMLSpanElement>(null);
  const colorRef = useRef<Vector3DA>(init.rgb);
  const alphaRef = useRef<number>(init.alpha); // was 0, which made the result box transparent
  const onChangeRef = useRef(onChange);
  const [currentColor, setCurrentColor] = useState<Vector3DA>(init.rgb);
  const [svPos, setSvPos] = useState<Point2D>(init.sv);
  const [huePos, setHuePos] = useState(init.hue);
  const [alphaPos, setAlphaPos] = useState(init.alpha);

  onChangeRef.current = onChange;
  /** Redraws the alpha bar for the current color (callback ref so it also runs on mount) */
  const setAlphaCanvas = useCallback((node: HTMLCanvasElement | null) => {
    alphaCanvas.current = node;
    drawAlphaBar(node, colorRef.current);
  }, []);

  const setSvCanvas = useCallback(
    (node: HTMLCanvasElement | null) => {
      svCanvas.current = node;
      drawSvBox(init.hue * 360, node);
    },
    [init],
  );

  const setHueCanvas = useCallback((node: HTMLCanvasElement | null) => {
    hueCanvas.current = node;
    drawHueBar(node);
  }, []);

  const setColorResultCanvas = useCallback((node: HTMLCanvasElement | null) => {
    colorResultCanvas.current = node;
    drawColorResultBox(node, colorRef.current, alphaRef.current);
  }, []);

  /** Moves the SV crosshair to the given fractions and computes the color from HSV */
  function selectSv(x: number, y: number, hueFraction = huePos) {
    const rgb = hsvToRgb([hueFraction * 360, x, 1 - y]);
    colorRef.current = rgb;
    setSvPos({ x, y });
    setCurrentColor(rgb);
    drawAlphaBar(alphaCanvas.current, rgb);
    drawColorResultBox(colorResultCanvas.current, rgb, alphaRef.current);
    onChangeRef.current?.(getValue());
  }

  /** Moves the hue crosshair, redraws the SV box, then recomputes the color */
  function selectHue(x: number) {
    setHuePos(x);
    drawSvBox(x * 360, svCanvas.current);
    selectSv(svPos.x, svPos.y, x);
  }
  /** Updates alpha state, mirrors it in the ref and redraws the result box */
  function selectAlpha(a: number) {
    alphaRef.current = a;
    setAlphaPos(a);
    drawColorResultBox(colorResultCanvas.current, colorRef.current, a);
    onChangeRef.current?.(getValue());
  }

  /** Sets the color from outside the canvases (inputs), moving crosshairs and redrawing */
  function setColor(rgb: Vector3DA, a = alphaRef.current) {
    const [h, s, v] = rgbToHsv(rgb);
    // achromatic colors have a null hue, keep the current one
    const hue = h === null ? huePos : h / 360;
    colorRef.current = rgb;
    alphaRef.current = a;
    setHuePos(hue);
    setSvPos({ x: s ?? 0, y: 1 - (v ?? 1) });
    setAlphaPos(a);
    setCurrentColor(rgb);
    drawSvBox(hue * 360, svCanvas.current);
    drawAlphaBar(alphaCanvas.current, rgb);
    drawColorResultBox(colorResultCanvas.current, rgb, a);
    onChangeRef.current?.(getValue());
  }

  function getValue() {
    return {
      rgb: colorRef.current,
      alpha: alphaRef.current,
      hex: rgbToHex(colorRef.current),
    };
  }

  const handleSvPointer = createPointerHandler(svCrosshair, selectSv);
  const handleHuePointer = createPointerHandler(hueCrosshair, (x) =>
    selectHue(x),
  );
  const handleAlphaPointer = createPointerHandler(alphaCrosshair, (x) =>
    selectAlpha(x),
  );
  const handleSvKey = createArrowHandler(
    (dx, dy, s) =>
      selectSv(nudgeCrosshair(svPos.x, dx, s), nudgeCrosshair(svPos.y, dy, s)),
    true,
  );
  const handleHueKey = createArrowHandler((dx, _, s) =>
    selectHue(nudgeCrosshair(huePos, dx, s)),
  );
  const handleAlphaKey = createArrowHandler((dx, _, s) =>
    selectAlpha(nudgeCrosshair(alphaPos, dx, s)),
  );

  return {
    currentColor,
    svPos,
    huePos,
    svCrosshair,
    hueCrosshair,
    alphaPos,
    alphaCrosshair,
    setColor,
    getValue,
    svCanvas: setSvCanvas,
    hueCanvas: setHueCanvas,
    alphaCanvas: setAlphaCanvas,
    colorResultCanvas: setColorResultCanvas,
    handleSvPointer,
    handleHuePointer,
    handleAlphaPointer,
    handleSvKey,
    handleHueKey,
    handleAlphaKey,
  };
}
