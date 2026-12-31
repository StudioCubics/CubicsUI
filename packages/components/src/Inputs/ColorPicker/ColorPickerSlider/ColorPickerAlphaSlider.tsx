import type { ReactElement } from "react";
import { useColorPicker } from "../ColorPicker";
import type { ColorPickerSliderProps } from "../ColorPicker.types";
import { ColorPickerSlider } from "./ColorPickerSlider";

export function ColorPickerAlphaSlider(
  props: Partial<ColorPickerSliderProps>,
): ReactElement {
  const {
    alphaCanvas,
    alphaCrosshair,
    alphaPos,
    handleAlphaKey,
    handleAlphaPointer,
  } = useColorPicker();
  return (
    <ColorPickerSlider
      {...props}
      canvasRef={alphaCanvas}
      crosshairRef={alphaCrosshair}
      position={alphaPos}
      handleKeyDown={handleAlphaKey}
      handlePointer={handleAlphaPointer}
      blendCrosshair
    />
  );
}
