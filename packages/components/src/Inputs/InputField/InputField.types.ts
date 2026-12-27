import type { ComponentProps, ReactNode } from "react";
import type {
  UseRippleProps,
  UseRippleReturn,
} from "../../Misc/Ripple/Ripple.types";
import type { TextOrListProps } from "../../Typography/TextOrList/TextOrList.types";

/** These props are extended by anything using InputField */
export interface InputFieldSharedProps {
  /** Label for the input containing helpful info */
  label?: string;
  /** Text or array of text containing error info about the input if the input is errored */
  error?: TextOrListProps["text"];
  /** Text or array of text containing  info about the input */
  helperText?: TextOrListProps["text"];
  /** Size of the input and its label, to use the html attribute `size` use `htmlSize` if the component allows it @default "md"*/
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Place to add anything that should go above the inputSurface and below the label */
  beforeSurface?: ReactNode;
  /** Place to add anything that should go under the inputSurface and above the helperText */
  afterSurface?: ReactNode;
  /** Adornment at the start of the inputSurface */
  startAdornment?: ReactNode;
  /** Adornment at the end of the inputSurface */
  endAdornment?: ReactNode;
  /** Expands width to 100% of container.*/
  fullWidth?: boolean;
  /** Removes padding around inputSurface, use when using a button for start or end icon. */
  disablePadding?: boolean;
  /** Sizes the field from its label or helper text instead of the input's own width (`size`, `htmlSize`, content). The input stretches to fill that width */
  disableInputWidth?: boolean;
  /** Removes ripple effect when clicking on the input */
  disableRipple?: boolean;
  /** Additional classNames that get passed to the root */
  rootClass?: string;
}

export type InputFieldChildren = (props: {
  /** Bind with onClick to trigger ripple on inputSurface */
  createRipple: UseRippleReturn<HTMLElement>["createRipple"];
}) => ReactNode;

/** These are InputField's own props that needs to be passed a value when building a new component using `<InputField/>` */
export type InputFieldOwnProps = {
  /** id of the input element */
  inputId: string;
  /** Id of the helperText or error  */
  descriptionId?: string;
  /** The input element that will be wrapped by `inputSurface` */
  children: InputFieldChildren;
  /**
   * The slotProps for the InputField these will also be inherited by components using InputField {@link InputFieldSlotProps}
   * ```
   *  root <div/>
   *   ├ label <label/>
   *   ├ {beforeSurface}
   *   ├ inputSurface <div/>
   *   ├    ├ startAdornment <span/>
   *   ├    ├    ├ {startAdornment}
   *   ├    ├ {children}
   *   ├    ├ endAdornment <span/>
   *   ├    ├    ├ {endAdornment}
   *   ├    ├ {ripple}
   *   ├ {afterSurface}
   *   ├ helperText <TextOrString/>
   * ```
   */
  slotProps?: InputFieldSlotProps;
};

export type InputFieldProps = InputFieldOwnProps & InputFieldSharedProps;

export interface InputFieldSlotProps {
  /** This is the root div of the InputField component, to pass a className to the root use `rootClass` prop */
  root?: Omit<ComponentProps<"div">, "className">;
  /** Contains the label text in a `<label/>`,
   * The `<label/>` is styled to `overflowWrap: "break-word"` to be able to render long labels,
   * It also gets a `*` rendered in the beginning if a required input exists inside the `inputSurface` */
  label?: ComponentProps<"label">;
  /** This is the visual surface of the input, when a ripple is triggered using this  */
  inputSurface?: ComponentProps<"div">;
  /** Contains the startAdornment in a `<span/>` */
  startAdornment?: ComponentProps<"span">;
  /** Contains the endAdornment in a `<span/>` */
  endAdornment?: ComponentProps<"span">;
  /** Props for the useRipple component. @see {@link UseRippleProps}*/
  ripple?: UseRippleProps;
  /** Contains a `<p/>` or `<ul/>` tag with the helper text,
   * this is used when error is passed and also when helperText is passed,
   * error always takes precedence over helperText if both are passed.
   * @see {@link TextOrListProps} */
  helperText?: TextOrListProps;
}
