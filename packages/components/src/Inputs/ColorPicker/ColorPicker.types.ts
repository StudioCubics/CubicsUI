import type { ColorFormat, ColorFormatOptions } from "@cubicsui/colors";
import type { Point2D, RequireKeys, Vector3DA } from "@cubicsui/types";
import type {
  ComponentProps,
  KeyboardEvent,
  KeyboardEventHandler,
  PointerEvent,
  PointerEventHandler,
  RefObject,
} from "react";
import type {
  CardContentProps,
  CardFooterProps,
  CardProps,
} from "../../Display/Card/Card.types";
import type { PopoverProps } from "../../Layout/Popover/Popover.types";
import type { SelectProps } from "../Select/Select.types";
import type { TextInputProps } from "../TextInput/TextInput.types";

/** The color reported by the picker through `onChange` and `onClose` */
export interface ColorPickerValue {
  /** sRGB, each channel 0 to 1 */
  rgb: Vector3DA;
  /** 0 to 1, always 1 when the `alpha` prop is off */
  alpha: number;
  /** The hex code for the color */
  hex: string;
}

export interface ColorPickerBaseProps {
  /** Colors will have an alpha value along with it and the color picker will have an alpha slider
   * @default false */
  alpha?: boolean;
  /** Any css accepted color string, read once on mount. Falls back to red when missing or invalid */
  defaultColor?: string;
  /** Formats the result inputs can show and edit, the first one is the initial format.
   * Only the formats you import end up in the bundle, a Select is shown when there is more than one
   * @default [rgbFormat, hsvFormat, hexFormat] */
  formats?: ColorFormat[];
  /** Rounding, precision, hex casing and clamping options shared by every format*/
  formatOptions?: ColorFormatOptions;
  /** Runs on every change while picking */
  onChange?: (value: ColorPickerValue) => void;
  /** Runs once when the popover closes, with the final value */
  onClose?: (value: ColorPickerValue) => void;
  /**
   * The slot props for `<ColorPicker/>` {@link ColorPickerSlotProps}
   * ```
   *  root <Popover/>
   *   ├ surface <Card/>
   *   ├    ├ content <CardContent/>
   *   ├    ├    ├ hueSlider <ColorPickerHueSlider/>
   *   ├    ├    ├ svSlider <ColorPickerSvSlider/>
   *   ├    ├    ├ alphaSlider <ColorPickerAlphaSlider/>
   *   ├    ├ result <ColorPickerResult/>
   * ```
   */
  slotProps?: ColorPickerSlotProps;
}
export interface ColorPickerSlotProps {
  /** The main card acting as the surface of the colorpicker */
  surface?: CardProps;
  content?: CardContentProps;
  hueSlider?: Partial<ColorPickerSliderProps>;
  svSlider?: Partial<ColorPickerSliderProps>;
  alphaSlider?: Partial<ColorPickerSliderProps>;
  result?: ColorPickerResultProps;
}
/** Props for the `<ColorPicker/>` component, it is a popover so it accepts all of its props */
export type ColorPickerProps = Omit<PopoverProps, "onClose"> &
  ColorPickerBaseProps;

/** Props after defaults are applied, optional props that have a default become required */
export type ResolvedColorPickerProps = RequireKeys<
  ColorPickerProps,
  "alpha" | "formats" | "formatOptions"
>;

/** Callback ref for a canvas, it draws the canvas when it mounts */
type ColorPickerCanvasRef = (node: HTMLCanvasElement | null) => void;

/** What `useColorPickerState` returns: state, refs and handlers only */
export interface UseColorPickerStateReturn {
  /** Current color as sRGB, each channel 0 to 1 */
  currentColor: Vector3DA;
  /** Position of the saturation/value crosshair as fractions (0 to 1), x is saturation and y is inverted value */
  svPos: Point2D;
  /** Position of the hue crosshair as a fraction (0 to 1) of 360 degrees */
  huePos: number;
  /** Alpha from 0 to 1, also the position of the alpha crosshair */
  alphaPos: number;
  /** Crosshair elements, focused when their canvas is pressed so arrow keys work */
  svCrosshair: RefObject<HTMLSpanElement | null>;
  hueCrosshair: RefObject<HTMLSpanElement | null>;
  alphaCrosshair: RefObject<HTMLSpanElement | null>;
  /** Pointer handlers, attach to both `onPointerDown` and `onPointerMove` of the canvas */
  handleAlphaPointer: (e: PointerEvent<HTMLCanvasElement>) => void;
  handleHuePointer: (e: PointerEvent<HTMLCanvasElement>) => void;
  handleSvPointer: (e: PointerEvent<HTMLCanvasElement>) => void;
  /** Arrow key handlers for the crosshairs, 1% per press and 10% with shift */
  handleAlphaKey: (e: KeyboardEvent<HTMLSpanElement>) => void;
  handleSvKey: (e: KeyboardEvent<HTMLSpanElement>) => void;
  handleHueKey: (e: KeyboardEvent<HTMLSpanElement>) => void;
  /** Callback refs for the canvases */
  svCanvas: ColorPickerCanvasRef;
  hueCanvas: ColorPickerCanvasRef;
  alphaCanvas: ColorPickerCanvasRef;
  /** Canvas that previews the resulting color (with alpha) */
  colorResultCanvas: ColorPickerCanvasRef;
  /** Sets the color from outside the canvases (the text inputs), moving the crosshairs and redrawing.
   * `a` defaults to the current alpha */
  setColor: (rgb: Vector3DA, a?: number) => void;
  /** Reads the latest value from refs, safe to call from callbacks without stale closures */
  getValue: () => ColorPickerValue;
}

/** State plus the resolved props, what consumers read from context */
export interface ColorPickerContextValue
  extends UseColorPickerStateReturn, ResolvedColorPickerProps {}

/** Props of the shared slider, a 1D bar when `position` is a number and a 2D area when it is a `Point2D` */
export interface ColorPickerSliderProps extends ComponentProps<"div"> {
  /** Callback ref of the canvas that is drawn */
  canvasRef: ColorPickerCanvasRef;
  /** Ref of the focusable crosshair */
  crosshairRef: RefObject<HTMLSpanElement | null>;
  /** Arrow key handler of the crosshair */
  handleKeyDown: KeyboardEventHandler<HTMLSpanElement>;
  /** Inverts the crosshair against what is behind it so it stays visible on any color */
  blendCrosshair?: boolean;
  /** Pointer handler, used for both press and drag */
  handlePointer: PointerEventHandler<HTMLCanvasElement>;
  /** Crosshair position as fractions (0 to 1), a number for 1D and a point for 2D */
  position: number | Point2D;
  /**
   * The slot props for `<ColorPickerSlider/>` {@link ColorPickerSliderSlotProps}
   * ```
   *  root <div/>
   *   ├ palette <canvas/>
   *   ├ crosshair <span/>
   * ```
   */
  slotProps?: ColorPickerSliderSlotProps;
}
export interface ColorPickerSliderSlotProps {
  /** The `<canvas/>` of the slider */
  palette?: ComponentProps<"canvas">;
  /** The `<span/>` crosshair for selecting color */
  crosshair?: ComponentProps<"span">;
}

export interface ColorPickerResultProps extends CardFooterProps {
  /**
   * The slot props for `<ColorPickerResult/>` {@link ColorPickerResultSlotProps}
   * ```
   *  root <CardFooter/>
   *   ├ inputs <div/>
   *   ├    ├ formatSelect <Select/>
   *   ├    ├    ├ formatSelectOption <option/>
   *   ├    ├ inputFragments <div/>
   *   ├    ├    ├ fragmentTextInput <TextInput/>
   *   ├ colorResultWrapper <div/>
   *   ├    ├ colorResult <canvas/>
   * ```
   */
  slotProps?: ColorPickerResultSlotProps;
}

export interface ColorPickerResultSlotProps {
  /** The `<div/>` containing all the inputs */
  inputs?: ComponentProps<"div">;
  /** The format `<Select/>` */
  formatSelect?: Partial<SelectProps>;
  /** Each <option/> for the format select */
  formatSelectOption?: ComponentProps<"option">;
  /** The `<div/>` containing all the color fragments inputs */
  inputFragments?: ComponentProps<"div">;
  /** Props passed to this will spread over all the color fragments and alpha's `<TextInput/>` */
  fragmentTextInput?: Partial<TextInputProps>;
  /** The `<div/>` wrapper for the colorResult */
  colorResultWrapper?: ComponentProps<"div">;
  /** The `<canvas/>` that shows the current color */
  colorResult?: ComponentProps<"canvas">;
}
