import type { KeyboardEventKeyValue, KeyboardInput } from "@cubicsui/types";
import type { ComponentProps } from "react";

export type KbdKeyProps = {
  /** The content of the key in string */
  content: string;
  /** The width of the key @default 1 */
  sizeX?: number;
  /** The height of the key @default 1 */
  sizeY?: number;
};

export type KbdKeyList = Partial<Record<KeyboardEventKeyValue, KbdKeyProps>>;

/** Check {@link KeyboardEventKeyValue} for a list of values that can be passed, a random string can also be passed */
export type KbdKey = KbdKeyProps | KeyboardEventKeyValue | (string & {});
export type KbdKeyArray = KbdKey[];
export type KbdKeyNestedArray = KbdKey[][];
export type KbdKeys = KeyboardInput<KbdKey>;

export interface KbdProps extends Omit<ComponentProps<"div">, "children"> {
  /** The keys to render based on {@link KeyboardEventKeyValue} */
  keys: KbdKeys;
  /** The size of the font and overall spacing */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Color theme of the Kbd. */
  color?: "primary" | "secondary" | "tertiary" | "error" | "warn" | "success";
  /** Renders a realistic keyboard key designed after one of my favourite logitech keyboards, @see {@link https://www.logitech.com/assets/50765/2/mk215-setup-guide.pdf **Logitech-MK215**} */
  realistic?: boolean;
  /** When true the key grows to fit its text, otherwise the text shrinks to fit the key */
  fitContent?: boolean;
  /** Renders each key combination inside a single kbd element. */
  grouped?: boolean;
}
