import type { DataAttributeName } from "@cubicsui/types";
import { toKebabCase } from "@cubicsui/utils";
import type {
  BorderRadiusToken,
  ColorToken,
  FontFamilyToken,
  FontSizeResponsiveToken,
  FontSizeStaticToken,
  FontSizeToken,
  GapToken,
  GlobalCssVars,
  GlobalCssVarsGroup,
} from "./GlobalCssVars.types";

/** Gap steps declared in CSS, as multiples of the base `--gap` unit */
export const GAP_STEPS: ReadonlySet<GapToken> = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24, 32,
]);

export const COLOR_TOKEN_KEYS: ReadonlySet<ColorToken> = new Set([
  "primary",
  "onPrimary",
  "primaryContainer",
  "onPrimaryContainer",
  "secondary",
  "onSecondary",
  "secondaryContainer",
  "onSecondaryContainer",
  "tertiary",
  "onTertiary",
  "tertiaryContainer",
  "onTertiaryContainer",
  "error",
  "onError",
  "errorContainer",
  "onErrorContainer",
  "warn",
  "onWarn",
  "warnContainer",
  "onWarnContainer",
  "success",
  "onSuccess",
  "successContainer",
  "onSuccessContainer",
  "background",
  "onBackground",
  "onBackgroundLow",
  "surface",
  "onSurface",
  "surfaceHigh",
  "surfaceHighest",
  "surfaceDim",
  "surfaceBright",
  "inputSurface",
  "primaryAlpha",
  "secondaryAlpha",
  "tertiaryAlpha",
  "errorAlpha",
  "warnAlpha",
  "successAlpha",
  "outline",
  "shadow",
  "scrim",
  "focus",
]);

export const BORDER_RADIUS_TOKEN_KEYS: ReadonlySet<BorderRadiusToken> = new Set(
  ["xs", "sm", "md", "lg", "xl", "pill"],
);

export const FONT_SIZE_STATIC_TOKEN_KEYS: ReadonlySet<FontSizeStaticToken> =
  new Set([
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "xl2",
    "xl3",
    "xl4",
    "xl5",
    "xl6",
    "xl7",
    "xl8",
    "xl9",
  ]);

export const FONT_SIZE_RESPONSIVE_TOKEN_KEYS: ReadonlySet<FontSizeResponsiveToken> =
  new Set([
    "caption",
    "code",
    "body2",
    "body",
    "subtitle",
    "h6",
    "h5",
    "h4",
    "h3",
    "h2",
    "h1",
    "display",
    "hero",
  ]);

export const FONT_SIZE_TOKEN_KEYS: ReadonlySet<FontSizeToken> = new Set([
  ...FONT_SIZE_RESPONSIVE_TOKEN_KEYS,
  ...FONT_SIZE_STATIC_TOKEN_KEYS,
]);

export const FONT_FAMILY_TOKEN_KEYS: ReadonlySet<FontFamilyToken> = new Set([
  "h",
  "p",
  "c",
]);

/** Maps each GlobalStyles group to its CSS variable prefix */
export const GROUPS: GlobalCssVarsGroup = {
  gap: { prefix: "gap", keys: [...GAP_STEPS].map(String) },
  br: { prefix: "br" },
  font: { prefix: "font" },
  fs: { prefix: "fs" },
  lh: { prefix: "lh", numeric: true },
  transition: { prefix: "transition" },
  blur: { prefix: "blur" },
  zi: { prefix: "z", numeric: true },
  misc: { prefix: "" },
  color: { prefix: "color" },
};

/** Variables outside numeric groups that should still be parsed as numbers */
const NUMERIC_VARS = new Set(["--gr"]);

/** Attributes that change which theme variables apply */
export const THEME_ATTRS: ReadonlySet<DataAttributeName> = new Set([
  "data-theme",
  "data-contrast",
  "data-locale",
]);

/** Resolves a CSS variable name from a group + key */
export const toVarName = (prefix: string, key: string): string => {
  // gap 1 is declared as --gap (the base unit), the rest as --gap-N
  if (prefix === "gap" && key === "1") return "--gap";
  const name = toKebabCase(key);
  return prefix ? `--${prefix}-${name}` : `--${name}`;
};

/**
 * Creates a lazy group.
 * With a style: returns the computed value.
 * Without one (server / first render / var mode): returns a `var(--x)` reference,
 * which resolves to the same value in CSS, so there is no flash.
 */
const createGroup = (
  style: CSSStyleDeclaration | null,
  prefix: string,
  numeric = false,
  keys?: string[],
) =>
  new Proxy(
    {},
    {
      get(_, key) {
        if (typeof key !== "string") return undefined;
        if (keys && !keys.includes(key)) return undefined; // not a declared step
        const varName = toVarName(prefix, key);
        if (!style) return `var(${varName})`;
        const value = style.getPropertyValue(varName).trim();
        if (!value) return undefined; // e.g. optional font families
        return numeric || NUMERIC_VARS.has(varName) ? Number(value) : value;
      },
    },
  );

/** Builds the {@link GlobalCssVars} object. Pass null to get var() references */
export const buildGlobalStyles = (
  style: CSSStyleDeclaration | null,
): GlobalCssVars => {
  const entries = Object.entries(GROUPS).map(
    ([group, { prefix, numeric, keys }]) => [
      group,
      createGroup(style, prefix, numeric, keys),
    ],
  );
  return Object.fromEntries(entries) as unknown as GlobalCssVars;
};
