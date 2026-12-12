import type { CssColorFunctionName, CssColorSpace } from "@cubicsui/types";
import { clampNullable } from "../../Math/clamp/clamp";
import type { ColorCoords } from "../formatColor";
import { wrapHue } from "../wrapHue";
import { CSS_COLOR_FUNCTION_NAMES } from "./cssColorFunctionNames";
import { CSS_COLORSPACES_COLOR_FN } from "./cssColorSpaces";
import { CSS_NAMED_COLORS_MAP } from "./cssNamedColors";

/** Parsed object containing the color space the color coords and optional alpha value */
export type CssParsedColor = {
  space: CssColorSpace;
  coords: ColorCoords;
  alpha: number | null;
};

const INV_ERR = new Error("Invalid color");

const NUMBER_PATTERN = "[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:e[+-]?\\d+)?";
const NUMBER_PATTERN_REGEX = new RegExp(`^${NUMBER_PATTERN}$`);
const HUE_PATTERN_REGEX = new RegExp(
  `^(${NUMBER_PATTERN})(deg|grad|rad|turn)?$`,
);
const HUE_UNIT_TO_DEGREES: Record<string, number> = {
  deg: 1,
  grad: 0.9,
  rad: 180 / Math.PI,
  turn: 360,
};

/** `<number> | <percentage>`, `pctOf` is what 100% stands for, null is `none` Parses numbers and percentages */
function parseCssNumericValue(tok: string, pctOf: number): number | null {
  if (tok === "none") return null;
  const isPct = tok.endsWith("%");
  const raw = isPct ? tok.slice(0, -1) : tok;
  if (!NUMBER_PATTERN_REGEX.test(raw)) throw INV_ERR;
  return isPct ? (parseFloat(raw) / 100) * pctOf : parseFloat(raw);
}

/** `<number> | <angle>` in degrees, null is `none` Parses and normalizes hue */
function parseCssHue(tok: string): number | null {
  if (tok === "none") return null;
  const m = HUE_PATTERN_REGEX.exec(tok);
  if (!m) throw INV_ERR;
  return wrapHue(parseFloat(m[1]) * HUE_UNIT_TO_DEGREES[m[2] ?? "deg"]);
}

/** Divide null numbers */
const divideNullable = (v: number | null, d: number) =>
  v === null ? null : v / d;

/** Splits `a b c / alpha` (modern) or `a, b, c, alpha` (legacy) */
function splitColorFunctionArgs(body: string, legacyOk: boolean) {
  const s = body.trim();
  if (s.includes(",")) {
    if (!legacyOk || s.includes("/") || s.includes("none")) throw INV_ERR;
    const parts = s.split(",").map((p) => p.trim());
    if (
      parts.length < 3 ||
      parts.length > 4 ||
      parts.some((p) => !p || /\s/.test(p))
    )
      throw INV_ERR;
    return {
      channels: parts.slice(0, 3),
      alpha: parts[3] as string | undefined,
      legacy: true,
    };
  }
  const [main, alpha, ...extra] = s.split("/");
  if (extra.length || (alpha !== undefined && !alpha.trim())) throw INV_ERR;
  return {
    channels: main.trim().split(/\s+/),
    alpha: alpha?.trim() as string | undefined,
    legacy: false,
  };
}

/** Parses a CSS hexadecimal color.
 * Supports #rgb, #rgba, #rrggbb, and #rrggbbaa. */
export function cssHexColorParser(s: string): CssParsedColor {
  const h = s.slice(1);
  if (!/^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(h)) throw INV_ERR;
  const full = h.length <= 4 ? [...h].map((c) => c + c).join("") : h;
  const byte = (i: number) => parseInt(full.slice(i, i + 2), 16) / 255;
  return {
    space: "rgb",
    coords: [byte(0), byte(2), byte(4)],
    alpha: full.length === 8 ? byte(6) : 1,
  };
}

/** Parses a CSS color string.
 * TODO add support for relative color syntax rgb(from red r g b)
 * Supports hexadecimal colors, named colors, transparent and CSS color functions such as rgb(), hsl(), lab(), oklch() and color(). */
export function cssColorParser(input: string): CssParsedColor {
  const s = input.toLowerCase();
  if (s === "transparent") return { space: "rgb", coords: [0, 0, 0], alpha: 0 };
  if (s.startsWith("#")) return cssHexColorParser(s);

  const named = CSS_NAMED_COLORS_MAP.get(s);
  if (named !== undefined) {
    return {
      space: "rgb",
      coords: [(named >> 16) & 255, (named >> 8) & 255, named & 255].map(
        (v) => v / 255,
      ) as ColorCoords,
      alpha: 1,
    };
  }

  const m = /^([a-z]+)\(([\s\S]*)\)$/.exec(s);
  if (!m || !CSS_COLOR_FUNCTION_NAMES.has(m[1] as CssColorFunctionName))
    throw INV_ERR;
  const name = m[1];
  const { channels, alpha, legacy } = splitColorFunctionArgs(
    m[2],
    /^(?:rgba?|hsla?)$/.test(name),
  );

  let space = (
    name === "rgba" ? "rgb" : name === "hsla" ? "hsl" : name
  ) as CssColorSpace;
  let ch = channels;
  if (name === "color") {
    space = ch[0] as CssColorSpace;
    if (!CSS_COLORSPACES_COLOR_FN.has(space)) throw INV_ERR;
    ch = ch.slice(1);
  }
  if (ch.length !== 3) throw INV_ERR;

  let coords: ColorCoords;
  switch (space) {
    case "rgb":
      // legacy syntax can't mix numbers and percentages
      if (legacy && new Set(ch.map((c) => c.endsWith("%"))).size > 1)
        throw INV_ERR;
      coords = ch.map((t) =>
        divideNullable(
          clampNullable(0, parseCssNumericValue(t, 255), 255),
          255,
        ),
      ) as ColorCoords;
      break;
    case "hsl":
    case "hwb":
      if (
        space === "hsl" &&
        legacy &&
        !(ch[1].endsWith("%") && ch[2].endsWith("%"))
      )
        throw INV_ERR;
      coords = [
        parseCssHue(ch[0]),
        divideNullable(
          clampNullable(0, parseCssNumericValue(ch[1], 100), 100),
          100,
        ),
        divideNullable(
          clampNullable(0, parseCssNumericValue(ch[2], 100), 100),
          100,
        ),
      ];
      break;
    case "lab":
      coords = [
        clampNullable(0, parseCssNumericValue(ch[0], 100), 100),
        parseCssNumericValue(ch[1], 125),
        parseCssNumericValue(ch[2], 125),
      ];
      break;
    case "lch":
      coords = [
        clampNullable(0, parseCssNumericValue(ch[0], 100), 100),
        clampNullable(0, parseCssNumericValue(ch[1], 150), Infinity),
        parseCssHue(ch[2]),
      ];
      break;
    case "oklab":
      coords = [
        clampNullable(0, parseCssNumericValue(ch[0], 1), 1),
        parseCssNumericValue(ch[1], 0.4),
        parseCssNumericValue(ch[2], 0.4),
      ];
      break;
    case "oklch":
      coords = [
        clampNullable(0, parseCssNumericValue(ch[0], 1), 1),
        clampNullable(0, parseCssNumericValue(ch[1], 0.4), Infinity),
        parseCssHue(ch[2]),
      ];
      break;
    default: // color(<predefined space> a b c)
      coords = ch.map((t) => parseCssNumericValue(t, 1)) as ColorCoords;
  }

  return {
    space,
    coords,
    alpha:
      alpha === undefined
        ? 1
        : clampNullable(0, parseCssNumericValue(alpha, 1), 1),
  };
}
