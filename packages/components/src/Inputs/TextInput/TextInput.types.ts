import type { ComponentProps } from "react";
import type {
  InputFieldSharedProps,
  InputFieldSlotProps,
} from "../InputField/InputField.types";

export interface TextInputProps
  extends
    InputFieldSharedProps,
    Omit<ComponentProps<"input">, "size" | "type"> {
  /** Only text type inputs are allowed here */
  type?: "text" | "email" | "search" | "tel" | "url";

  /** size attribute of the html `<input size=""/>` element */
  htmlSize?: ComponentProps<"input">["size"];

  /**
   * The slot props for the `<TextInput/>` {@link TextInputSlotProps}
   * ```
   *  root <div/>
   *   ├ label <label/>
   *   ├ {beforeSurface}
   *   ├ inputSurface <div/>
   *   ├    ├ startAdornment <span/>
   *   ├    ├    ├ {startAdornment}
   *   ├    ├ input <input/>
   *   ├    ├ endAdornment <span/>
   *   ├    ├    ├ {endAdornment}
   *   ├    ├ {ripple}
   *   ├ {afterSurface}
   *   ├ helperText <TextOrString/>
   * ```
   */
  slotProps?: TextInputSlotProps;
}

export type TextInputSlotProps = InputFieldSlotProps;
