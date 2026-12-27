"use client";

import { cn } from "@cubicsui/utils";
import {
  type Context,
  createContext,
  type ReactElement,
  useContext,
} from "react";
import { Card } from "../../Display/Card/Card";
import { CardContent } from "../../Display/Card/CardContent/CardContent";
import { Popover } from "../../Layout/Popover/Popover";
import styles from "./ColorPicker.module.css";
import type {
  ColorPickerContextValue,
  ColorPickerProps,
} from "./ColorPicker.types";
import { COLOR_PICKER_DEFAULTS } from "./ColorPicker.utils";
import { ColorPickerResult } from "./ColorPickerResult/ColorPickerResult";
import { ColorPickerAlphaSlider } from "./ColorPickerSlider/ColorPickerAlphaSlider";
import { ColorPickerHueSlider } from "./ColorPickerSlider/ColorPickerHueSlider";
import { ColorPickerSvSlider } from "./ColorPickerSlider/ColorPickerSvSlider";
import { useColorPickerState } from "./useColorPickerState";

export const ColorPickerContext: Context<ColorPickerContextValue | null> =
  createContext<ColorPickerContextValue | null>(null);

export function useColorPicker(): ColorPickerContextValue {
  const c = useContext(ColorPickerContext);
  if (!c) throw new Error("Components must be wrapped in <ColorPicker/>");
  return c;
}

export function ColorPicker(props: ColorPickerProps): ReactElement {
  const {
    className,
    onToggle,
    onClose,
    onChange,
    defaultColor,
    alpha = COLOR_PICKER_DEFAULTS.alpha,
    formatOptions = COLOR_PICKER_DEFAULTS.formatOptions,
    formats = COLOR_PICKER_DEFAULTS.formats,
    slotProps = {},
    ...rest
  } = props;
  const value = useColorPickerState(alpha, defaultColor, onChange);
  return (
    <ColorPickerContext.Provider
      value={{ ...value, alpha, defaultColor, formats, formatOptions }}
    >
      <Popover
        className={cn(styles.root, className)}
        onClose={() => {
          onClose?.(value.getValue());
        }}
        {...rest}
      >
        <Card
          {...slotProps.surface}
          className={cn(slotProps.surface?.className, styles.surface)}
        >
          <CardContent
            {...slotProps.content}
            className={cn(slotProps.content?.className, styles.content)}
          >
            <ColorPickerHueSlider {...slotProps.hueSlider} />
            <ColorPickerSvSlider {...slotProps.svSlider} />
            {alpha && <ColorPickerAlphaSlider {...slotProps.alphaSlider} />}
          </CardContent>
          <ColorPickerResult {...slotProps.result} />
        </Card>
      </Popover>
    </ColorPickerContext.Provider>
  );
}
