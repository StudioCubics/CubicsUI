import type {
  CSSProperties,
  MouseEvent,
  ReactElement,
  TouchEvent,
} from "react";

export interface UseRippleProps {
  /**
   * duration of the ripple in miliseconds
   * @default 750
   */
  duration?: number;
  /**
   * color of the ripple
   * @default "currentColor"
   */
  color?: CSSProperties["color"];
  /**
   * disabled ripple effect
   * @default false
   */
  disabled?: boolean;
}

export type UseRippleReturn<C extends HTMLElement> = {
  /** Function to trigger the ripple event */
  createRipple: (event: TouchEvent<C> | MouseEvent<C>) => void;
  /** The ripple elements to be rendered inside the relative parent container*/
  rippleElements: ReactElement[];
};
export interface Ripple {
  key: number;
  size: number;
  x: number;
  y: number;
  blur: number;
}
