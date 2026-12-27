import type { ReactElement } from "react";
import { useColorPicker } from "../ColorPicker";
import type { ColorPickerSliderProps } from "../ColorPicker.types";
import { ColorPickerSlider } from "./ColorPickerSlider";

export function ColorPickerSvSlider(
  props: Partial<ColorPickerSliderProps>,
): ReactElement {
  const { svCanvas, svCrosshair, svPos, handleSvKey, handleSvPointer } =
    useColorPicker();
  return (
    <ColorPickerSlider
      {...props}
      canvasRef={svCanvas}
      crosshairRef={svCrosshair}
      position={svPos}
      handleKeyDown={handleSvKey}
      handlePointer={handleSvPointer}
      blendCrosshair
    />
  );
}
