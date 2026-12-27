import { cn, mergeEvents, mergeRefs } from "@cubicsui/utils";
import type { CSSProperties, ReactElement } from "react";
import type { ColorPickerSliderProps } from "../ColorPicker.types";
import styles from "./ColorPickerSlider.module.css";

export function ColorPickerSlider(props: ColorPickerSliderProps): ReactElement {
  const {
    canvasRef,
    crosshairRef,
    position,
    blendCrosshair,
    handleKeyDown,
    handlePointer,
    className,
    slotProps = {},
    ...rest
  } = props;
  // a Point2D position makes it a 2D area, a number makes it a 1D bar
  const isArea = typeof position === "object";
  return (
    <div
      className={cn(className, styles.root, isArea && styles.area)}
      {...rest}
    >
      <canvas
        {...slotProps.palette}
        ref={mergeRefs(slotProps.palette?.ref, canvasRef)}
        className={cn(slotProps.palette?.className, styles.palette)}
        onPointerDown={mergeEvents(
          slotProps.palette?.onPointerDown,
          handlePointer,
        )}
        onPointerMove={mergeEvents(
          slotProps.palette?.onPointerMove,
          handlePointer,
        )}
      />
      <span
        tabIndex={0}
        {...slotProps.crosshair}
        ref={mergeRefs(slotProps.crosshair?.ref, crosshairRef)}
        className={cn(slotProps.crosshair?.className, styles.crosshair)}
        onKeyDown={mergeEvents(slotProps.crosshair?.onKeyDown, handleKeyDown)}
        style={
          {
            ...(isArea
              ? { "--x": `${position.x * 100}%`, "--y": `${position.y * 100}%` }
              : { "--pos": `${position * 100}%` }),
            ...(blendCrosshair
              ? {
                  borderColor: "white",
                  mixBlendMode: "difference",
                }
              : {}),
            ...slotProps.crosshair?.style,
          } as CSSProperties
        }
      />
    </div>
  );
}
