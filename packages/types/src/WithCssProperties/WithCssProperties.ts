import type { CSSProperties } from "react";

/** Adds custom tokens to a CSS property's type while keeping them in autocomplete */
export type WithCSSProperties<
  Token extends string,
  Key extends keyof CSSProperties,
> = Token | (CSSProperties[Key] & {});
