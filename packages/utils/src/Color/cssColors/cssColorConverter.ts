import type {
  ColorCoords,
  CssColor,
  CssColorSpace,
  Vector3DA,
} from "@cubicsui/types";
import { clampNullable } from "../../Math/clamp/clamp";
import { CSS_COLOR_MODELS, type CssColorModel } from "./cssColorModels";
import { type CssParsedColor, cssColorParser } from "./cssColorParser";
import { CSS_COLORSPACES_ALL } from "./cssColorSpaces";
import { cssColorStringFormatter } from "./cssColorStringFormatter";
import {
  COLOR_MIX_ARGUMENT_PATTERN,
  COLOR_MIX_METHOD_PATTERN,
} from "./cssColorStringRegex";
import { CSS_UNRESOLVABLE_COLORS } from "./cssUnresolvableColors";

// ColorSpace  | Primaries | White point | Transfer function
// ----------- | --------- | ----------- | -----------
// sRGB        | sRGB      | D65         | sRGB
// Display P3  | P3        | D65         | sRGB
// Adobe RGB   | a98       | D65         | a98
// ProPhoto RGB| prophoto  | D50         | prophoto
// Rec. 2020   | rec2020   | D65         | rec2020

function modelOf(s: CssColorSpace): CssColorModel {
  return s === "rgb" ? "srgb" : s === "xyz" ? "xyz-d65" : s;
}

function inv(fragment: string) {
  return new TypeError(`Invalid CSS color: "${fragment}"`);
}

function convertCssColorCoords(
  { space: from, coords }: CssParsedColor,
  to: CssColorSpace,
): ColorCoords {
  const [a, b] = [modelOf(from), modelOf(to)];
  // same model: keep the coordinates untouched (and the `none`s)
  const out =
    a === b
      ? coords
      : CSS_COLOR_MODELS[b].fromXyz(
          CSS_COLOR_MODELS[a].toXyz(coords.map((v) => v ?? 0) as Vector3DA),
        );
  // legacy rgb() can't hold out of gamut values
  return to === "rgb"
    ? (out.map((v: number | null) => clampNullable(0, v, 1)) as ColorCoords)
    : out;
}

/** Finds the matching closing parenthesis, index of the parenthesis closing the one at `open`, -1 if unbalanced */
function findMatchingParenthesis(s: string, open: number): number {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === "(") depth++;
    else if (s[i] === ")" && --depth === 0) return i;
  }
  return -1;
}

/** Splits on commas that are not inside parentheses */
function splitTopLevelArguments(s: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") depth++;
    else if (s[i] === ")") depth--;
    else if (s[i] === "," && depth === 0) {
      parts.push(s.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(s.slice(start));
  return parts;
}

function convertSingleCssColor(color: string, space: CssColorSpace): string {
  // var(), env() and attr() can't be resolved here
  if (/\b(?:var|env|attr)\(/i.test(color)) return color;
  let parsed: CssParsedColor;
  try {
    parsed = cssColorParser(color);
  } catch {
    throw inv(color);
  }
  return cssColorStringFormatter(
    space,
    convertCssColorCoords(parsed, space),
    parsed.alpha,
  );
}

function convertCssColorExpression(expr: string, space: CssColorSpace): string {
  const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(
    expr,
  ) as RegExpExecArray;
  if (!core) throw inv(expr);
  if (CSS_UNRESOLVABLE_COLORS.has(core.toLowerCase())) return expr;

  const head = /^([a-z][a-z0-9-]*)\(/i.exec(core);
  if (!head) return lead + convertSingleCssColor(core, space) + trail;

  const open = head[0].length - 1;
  if (findMatchingParenthesis(core, open) !== core.length - 1) throw inv(core);
  const name = head[1].toLowerCase();
  const body = core.slice(open + 1, -1);

  if (name === "light-dark") {
    const parts = splitTopLevelArguments(body);
    if (parts.length !== 2) throw inv(core);
    return `${lead}${head[1]}(${parts.map((p) => convertCssColorExpression(p, space)).join(",")})${trail}`;
  }

  if (name === "color-mix") {
    const [method, ...colors] = splitTopLevelArguments(body);
    if (!COLOR_MIX_METHOD_PATTERN.test(method) || colors.length < 2)
      throw inv(core);
    const mixed = colors.map((part) => {
      const [, pre, color, post] = COLOR_MIX_ARGUMENT_PATTERN.exec(
        part,
      ) as RegExpExecArray;
      return pre + convertCssColorExpression(color, space) + post; // percentages are kept as is
    });
    return `${lead}${head[1]}(${[method, ...mixed].join(",")})${trail}`;
  }

  return lead + convertSingleCssColor(core, space) + trail;
}

/**
 * Converts every color in a CSS color expression to `colorSpace`, the rest of the
 * string (color-mix() method, percentages, whitespace) is returned as is.
 * Throws a TypeError when the expression is not a valid CSS color.
 * `currentcolor`, system colors and var()/env()/attr() are valid but can't be
 * converted, so they are left untouched.
 * `rgb`, `hsl` and `hwb` can't hold out of gamut colors, those are clipped.
 * ```ts
 * convertCssColor("color-mix(in srgb, #f00 20%, blue)", "oklch");
 * // "color-mix(in srgb, oklch(0.628 0.2577 29.2339) 20%, oklch(0.452 0.3132 264.052))"
 * ```
 */
export function convertCssColor(
  value: CssColor | string,
  colorSpace: CssColorSpace,
): CssColor {
  if (!CSS_COLORSPACES_ALL.has(colorSpace))
    throw new TypeError(`Unknown color space: "${colorSpace}"`);
  return convertCssColorExpression(value, colorSpace) as CssColor;
}

/** Type guard, true when `value` is a color {@link convertCssColor} can handle */
export function isCssColor(value: string): value is CssColor {
  try {
    convertCssColorExpression(value, "srgb");
    return true;
  } catch {
    return false;
  }
}
