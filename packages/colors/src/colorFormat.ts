import type { Vector3DA } from "@cubicsui/types";
import { clamp } from "@cubicsui/utils";
import type { FormatHexOptions } from "./formatHex";
/**
 * Describes how a color is displayed and edited as text in the picker's inputs.
 * One object per format (rgb, hsl, hex, cmyk...), passed to the picker through its `formats` prop
 * so only the formats a consumer imports end up in the bundle.
 *
 * Create channel-based formats with `defineColorFormat`, and build single-input formats like hex by hand.
 */
export interface ColorFormat {
  /** Unique key, used for the Select value and to look up `precision` overrides */
  key: string;
  /** User friendly label for the format, this is not the label of the fragment for that use `fragmentMeta` */
  label: string;
  /** Label, scale and limits of each input, its length is the number of inputs */
  fragmentMeta: ColorFormatFragmentMeta[];
  /**
   * Converts sRGB (0 to 1) to the text shown in each input.
   * @param rgb `[R, G, B]` from 0 to 1
   * @param options Rounding and formatting options
   * @returns One string per input, same length as `fragmentMeta`
   */
  toInputs: (rgb: Vector3DA, options: ColorFormatOptions) => string[];
  /**
   * Parses the input texts to sRGB (0 to 1).
   * @param values One string per input, same length as `fragmentMeta`
   * @param options Rounding and formatting options
   * @returns `[R, G, B]` from 0 to 1, or `null` when any value is invalid
   */
  fromInputs: (
    values: string[],
    options: ColorFormatOptions,
  ) => Vector3DA | null;
}

/** Describes a single input (one channel) of a {@link ColorFormat}. */
export interface ColorFormatFragmentMeta {
  /** Factor the canonical channel value is multiplied by for display, and divided by when parsing (e.g. `255` for rgb, `100` for percentages) */
  scale: number;
  /** Label of the input, e.g. "Red" or "Saturation" */
  label: string;
  /** Whether the displayed value is a percentage, shows a `%` adornment */
  pct: boolean;
  /** Decimal places of this fragment, overrides `roundTo` (and is overridden by `precision`) */
  decimals?: number;
  /** Lowest displayed value (after `scale`), used when `clampInputs` is on */
  min?: number;
  /** Highest displayed value (after `scale`), used when `clampInputs` is on */
  max?: number;
}

/** Options that control how colors are formatted into, and parsed from, the picker's inputs. */
export interface ColorFormatOptions extends FormatHexOptions {
  /** Rounds to specified decimal place
   * @default 1 */
  roundTo?: number;
  /** Per-format override of the decimal places, keyed by format `key`. A number applies to every channel,
   * an array is per channel. e.g. `{ oklab: [1, 4, 4] }` */
  precision?: Partial<Record<string, number | number[]>>;
  /** Shows alpha as 0 to 1 instead of a percentage
   * @default false */
  alphaAsFraction?: boolean;
  /** Clamps typed values to each channel's `min`/`max` instead of only clamping the final sRGB
   * @default false */
  clampInputs?: boolean;
}
/**
 * Creates a {@link ColorFormat} for a channel based color model (rgb, hsl, hsv, oklch, cmyk...).
 * The model's own conversion functions are passed in, so a format only bundles the math it uses.
 * Display values are `canonical value * scale` rounded per channel, and parsing divides by `scale`
 * and clamps the final sRGB to 0 to 1.
 *
 * Single-input formats like hex don't fit this helper, build those by hand.
 * ```ts
 * export const hsvFormat = defineColorFormat({
 *   key: "hsv",
 *   label: "HSV/HSB",
 *   fragmentMeta: [
 *     { label: "Hue", pct: false, scale: 1 },
 *     { label: "Saturation", pct: true, scale: 100 },
 *     { label: "Value", pct: true, scale: 100 },
 *   ],
 *   fromSrgb: rgbToHsv,
 *   toSrgb: (c) => hsvToRgb(c as Vector3DA),
 * });
 * ```
 */
export function defineColorFormat(
  def: {
    /** sRGB (0 to 1) -> this model's canonical coords, a `null` (powerless) channel is shown as `0` */
    fromSrgb: (rgb: Vector3DA) => (number | null)[];
    /** this model's canonical coords -> sRGB (0 to 1, may be out of gamut, it is clamped afterwards) */
    toSrgb: (c: number[]) => Vector3DA;
  } & Pick<ColorFormat, "key" | "label" | "fragmentMeta">,
): ColorFormat {
  const { key, label, fragmentMeta, fromSrgb, toSrgb } = def;
  return {
    key,
    label,
    fragmentMeta,
    toInputs: (rgb, options) =>
      fromSrgb(rgb).map((v, i) => {
        const val = (v ?? 0) * fragmentMeta[i].scale;
        return String(
          +val.toFixed(decimalsFor(key, i, fragmentMeta[i], options)),
        );
      }),
    fromInputs: (values, { clampInputs = false }) => {
      const nums = values.map(parseFloat);
      if (nums.some(Number.isNaN)) return null;
      const coords = nums.map((n, i) => {
        const { min = -Infinity, max = Infinity, scale } = fragmentMeta[i];
        return (clampInputs ? clamp(min, n, max) : n) / scale;
      });
      return toSrgb(coords).map((v) => clamp(0, v, 1)) as Vector3DA;
    },
  };
}

/** Decimal places for a channel: `precision` > fragment `decimals` > `roundTo` */
function decimalsFor(
  key: string,
  index: number,
  meta: ColorFormatFragmentMeta,
  { precision, roundTo = 1 }: ColorFormatOptions,
): number {
  const p = precision?.[key];
  return (Array.isArray(p) ? p[index] : p) ?? meta.decimals ?? roundTo;
}

/**
 * Creates the format of the alpha input. Alpha isn't part of any {@link ColorFormat} since it is shared by every format.
 * Shown as a percentage (0 to 100) by default, or as 0 to 1 with `alphaAsFraction`.
 * @param options Formatting options, uses `alphaAsFraction` and `roundTo`
 * @returns The label, whether it is a percentage, and the conversions between alpha (0 to 1) and the input text
 */
export const colorAlphaFormat = (
  options: ColorFormatOptions = {},
): {
  label: string;
  pct: boolean;
  /** Converts alpha (0 to 1) to the input text */
  toInput: (alpha: number) => string;
  /** Parses the input text to alpha (0 to 1), `null` when invalid */
  fromInput: (text: string) => number | null;
} => {
  const { alphaAsFraction = false, roundTo = 1 } = options;
  const scale = alphaAsFraction ? 1 : 100;
  const decimals = alphaAsFraction ? 2 : roundTo;
  return {
    label: "Alpha",
    pct: !alphaAsFraction,
    toInput: (alpha) => String(+(alpha * scale).toFixed(decimals)),
    fromInput: (text) => {
      const n = parseFloat(text);
      return Number.isNaN(n) ? null : clamp(0, n / scale, 1);
    },
  };
};
