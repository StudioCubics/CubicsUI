import type { ReactElement } from "react";
import { useColorPicker } from "../ColorPicker";
import type { ColorPickerSliderProps } from "../ColorPicker.types";
import { ColorPickerSlider } from "./ColorPickerSlider";

export function ColorPickerHueSlider(
  props: Partial<ColorPickerSliderProps>,
): ReactElement {
  const { hueCanvas, hueCrosshair, huePos, handleHueKey, handleHuePointer } =
    useColorPicker();
  return (
    <ColorPickerSlider
      {...props}
      canvasRef={hueCanvas}
      crosshairRef={hueCrosshair}
      position={huePos}
      handlePointer={handleHuePointer}
      handleKeyDown={handleHueKey}
    />
  );
}
