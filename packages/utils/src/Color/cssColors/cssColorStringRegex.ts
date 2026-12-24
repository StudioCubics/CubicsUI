/** Valid `in <space> [<hue-method> hue]` argument of color-mix() */
export const COLOR_MIX_METHOD_PATTERN: RegExp =
  /^\s*in\s+(?:srgb|srgb-linear|display-p3|display-p3-linear|a98-rgb|prophoto-rgb|rec2020|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch)(?:\s+(?:shorter|longer|increasing|decreasing|specified)\s+hue)?\s*$/i;

/** `[pct] <color> [pct]` inside a color-mix() argument */
export const COLOR_MIX_ARGUMENT_PATTERN: RegExp =
  /^(\s*(?:[\d.]+%\s+)?)([\s\S]*?)((?:\s+[\d.]+%)?\s*)$/;

/**
 * Source of a number: optional sign, integer or decimal (`.5` allowed) and optional exponent.
 * Matches `1`, `-0.5`, `.25`, `+3e-2`
 */
const NUMBER_PATTERN = "[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:e[+-]?\\d+)?";

/** Matches a string that is entirely a number, see {@link NUMBER_PATTERN} */
export const NUMBER_PATTERN_REGEX: RegExp = new RegExp(`^${NUMBER_PATTERN}$`);

/**
 * Matches a hue angle: a number with an optional unit (`deg`, `grad`, `rad` or `turn`).
 * Capture group 1 is the number, group 2 is the unit (`undefined` when omitted).
 * Matches `120`, `0.5turn`, `-90deg`
 */
export const HUE_PATTERN_REGEX: RegExp = new RegExp(
  `^(${NUMBER_PATTERN})(deg|grad|rad|turn)?$`,
);
