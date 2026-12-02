import type {
  CssBackgroundValue,
  CssBorderCornerRadiusValue,
  CssBorderRadiusValue,
  CssColor,
  CssFontFamilyValue,
  CssFontSizeValue,
  CssFontWeightValue,
  CssGapValue,
  CssMarginValue,
  CssMaxSizeValue,
  CssPaddingValue,
  CssSizeValue,
} from "@cubicsui/types";
import { toKebabCase } from "@cubicsui/utils";
import type { CSSProperties } from "react";
import type {
  FontFamilyTokens,
  FontSizeResponsiveTokens,
  FontSizeStaticTokens,
} from "../../Globals/GlobalCssVars/GlobalCssVars.types";
import {
  BORDER_RADIUS_TOKEN_KEYS,
  COLOR_TOKEN_KEYS,
  FONT_FAMILY_TOKEN_KEYS,
  FONT_SIZE_TOKEN_KEYS,
  GAP_STEPS,
} from "../../Globals/GlobalCssVars/GlobalCssVars.utils";
import type { SpacingPropName } from "./Box.types";

/** Splits a CSS value on top-level whitespace, keeping `calc()`, `var()` etc. intact */
function splitTokens(value: string): string[] {
  const tokens: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of value.trim()) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (/\s/.test(char) && depth === 0) {
      if (current) tokens.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

/** Converts a single number to a gap token (or `px`, or a negated token for negative steps) */
function normalizeNumber(n: number): string {
  if ((GAP_STEPS as readonly number[]).includes(n)) return `var(--gap-${n})`;
  // Negative steps (e.g. negative margins) negate the token
  if (n < 0 && (GAP_STEPS as readonly number[]).includes(-n))
    return `calc(-1 * var(--gap-${-n}))`;
  return `${n}px`;
}
/**
 * Normalizes gap, margin and padding values.
 * - `number` → gap token if it is a declared step, otherwise `px`
 * - `string` → split into 1–4 shorthand values, bare numeric tokens are treated as numbers,
 *   everything else (`auto`, `10px`, `calc()`, `var()`, `inherit`, `!important`) passes through
 */
export function normalizeSpace(
  value?: CssGapValue | CssMarginValue | CssPaddingValue,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "number") return normalizeNumber(value);
  return splitTokens(String(value))
    .map((token) =>
      /^-?\d*\.?\d+$/.test(token) ? normalizeNumber(Number(token)) : token,
    )
    .join(" ");
}

/**
 * Normalizes border radius values, every token is handled on its own.
 * - `number` → `px`
 * - token name (`md`) → `var(--br-md)`
 * - everything else (`50%`, `/`, `calc()`, `inherit`) passes through
 */
function normalizeRadius(
  value?: CssBorderRadiusValue | CssBorderCornerRadiusValue,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "number") return `${value}px`;
  return splitTokens(String(value))
    .map((token) => {
      if (/^-?\d*\.?\d+$/.test(token)) return `${Number(token)}px`;
      if ((BORDER_RADIUS_TOKEN_KEYS as readonly string[]).includes(token))
        return `var(--br-${token})`;
      return token;
    })
    .join(" ");
}

/** A whole value that is a color token name becomes `var(--color-x)`, anything else passes through */
function normalizeColor(
  value?: CssColor | CssBackgroundValue | string,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  const str = String(value);
  return (COLOR_TOKEN_KEYS as readonly string[]).includes(str)
    ? `var(--color-${toKebabCase(str)})`
    : str;
}
/**
 * Normalizes width, height and their min/max values.
 * - `number` and bare numeric strings → `px`
 * - everything else (`50%`, `auto`, `calc()`, `fit-content`) passes through
 */
function normalizeSize(
  value?: CssSizeValue | CssMaxSizeValue,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "number") return `${value}px`;
  return /^-?\d*\.?\d+$/.test(value) ? `${Number(value)}px` : value;
}

/**
 * Normalizes font size values.
 * - token name (`h1`, `md`) → `var(--fs-h1)`
 * - `number` and bare numeric strings → `px`
 * - everything else (`1.25rem`, `large`, `clamp()`) passes through
 */
function normalizeFontSize(
  value?:
    | keyof FontSizeStaticTokens
    | keyof FontSizeResponsiveTokens
    | CssFontSizeValue,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "number") return `${value}px`;
  if ((FONT_SIZE_TOKEN_KEYS as readonly string[]).includes(value))
    return `var(--fs-${value})`;
  return /^-?\d*\.?\d+$/.test(value) ? `${Number(value)}px` : value;
}

/** A whole value that is a font family token name becomes `var(--font-x)`, anything else passes through */
function normalizeFontFamily(
  value?: keyof FontFamilyTokens | CssFontFamilyValue,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  return (FONT_FAMILY_TOKEN_KEYS as readonly string[]).includes(value)
    ? `var(--font-${value})`
    : value;
}

/** Font weight has no tokens, the value is only converted to a string (`600` → `"600"`) */
function normalizeFontWeight(value?: CssFontWeightValue): string | undefined {
  return value === undefined || value === null ? undefined : String(value);
}
/**
 * Maps each CSS property to the prop names that can set it and the normalizer used for its value.
 * - Names are listed by priority: the full name wins over its alias (`margin` over `m`)
 * - Properties are ordered shorthand → axis → side so the cascade resolves correctly
 */
const BOX_PROPS_NAMES: Record<
  string,
  { names: readonly string[]; normalize: (value: never) => string | undefined }
> = {
  gap: { names: ["gap", "g"], normalize: normalizeSpace },
  rowGap: { names: ["rowGap", "gy"], normalize: normalizeSpace },
  columnGap: { names: ["columnGap", "gx"], normalize: normalizeSpace },

  margin: { names: ["margin", "m"], normalize: normalizeSpace },
  marginBlock: { names: ["marginBlock", "my"], normalize: normalizeSpace },
  marginInline: { names: ["marginInline", "mx"], normalize: normalizeSpace },
  marginTop: { names: ["marginTop", "mt"], normalize: normalizeSpace },
  marginRight: { names: ["marginRight", "mr"], normalize: normalizeSpace },
  marginBottom: { names: ["marginBottom", "mb"], normalize: normalizeSpace },
  marginLeft: { names: ["marginLeft", "ml"], normalize: normalizeSpace },

  padding: { names: ["padding", "p"], normalize: normalizeSpace },
  paddingBlock: { names: ["paddingBlock", "py"], normalize: normalizeSpace },
  paddingInline: { names: ["paddingInline", "px"], normalize: normalizeSpace },
  paddingTop: { names: ["paddingTop", "pt"], normalize: normalizeSpace },
  paddingRight: { names: ["paddingRight", "pr"], normalize: normalizeSpace },
  paddingBottom: { names: ["paddingBottom", "pb"], normalize: normalizeSpace },
  paddingLeft: { names: ["paddingLeft", "pl"], normalize: normalizeSpace },

  borderRadius: { names: ["borderRadius", "br"], normalize: normalizeRadius },
  borderTopLeftRadius: {
    names: ["borderRadiusTopLeft", "brtl"],
    normalize: normalizeRadius,
  },
  borderTopRightRadius: {
    names: ["borderRadiusTopRight", "brtr"],
    normalize: normalizeRadius,
  },
  borderBottomRightRadius: {
    names: ["borderRadiusBottomRight", "brbr"],
    normalize: normalizeRadius,
  },
  borderBottomLeftRadius: {
    names: ["borderRadiusBottomLeft", "brbl"],
    normalize: normalizeRadius,
  },

  background: { names: ["background", "bg"], normalize: normalizeColor },
  color: { names: ["color"], normalize: normalizeColor },
  minWidth: { names: ["minWidth", "minw"], normalize: normalizeSize },
  width: { names: ["width", "w"], normalize: normalizeSize },
  maxWidth: { names: ["maxWidth", "maxw"], normalize: normalizeSize },
  minHeight: { names: ["minHeight", "minh"], normalize: normalizeSize },
  height: { names: ["height", "h"], normalize: normalizeSize },
  maxHeight: { names: ["maxHeight", "maxh"], normalize: normalizeSize },

  fontSize: { names: ["fontSize", "fs"], normalize: normalizeFontSize },
  fontFamily: { names: ["fontFamily", "ff"], normalize: normalizeFontFamily },
  fontWeight: { names: ["fontWeight", "fw"], normalize: normalizeFontWeight },
};

/**
 * Resolves every spacing, border radius, background and color prop (including aliases)
 * into a normalized style object and removes them from the remaining props so they never reach the DOM.
 */
export function extractStyleProps<P extends object>(
  props: P,
): { styleProps: CSSProperties; rest: Omit<P, SpacingPropName> } {
  const rest = { ...props } as unknown as Record<string, unknown>;
  const styleProps: Record<string, string> = {};

  for (const [cssProp, { names, normalize }] of Object.entries(
    BOX_PROPS_NAMES,
  )) {
    let resolved: string | undefined;
    for (const name of names) {
      // Always delete, even when a higher priority name already resolved
      if (resolved === undefined) {
        resolved = (normalize as (v: unknown) => string | undefined)(
          rest[name],
        );
      }
      delete rest[name];
    }
    if (resolved !== undefined) styleProps[cssProp] = resolved;
  }

  return {
    styleProps: styleProps as CSSProperties,
    rest: rest as Omit<P, SpacingPropName>,
  };
}
