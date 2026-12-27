import type {
  ColorCoords,
  ColorSpace,
  CssColorSpace,
  NonCssColorSpace,
  Vector3DA,
  Vector4DA,
} from "@cubicsui/types";
import { clamp } from "@cubicsui/utils";
import { cmykToRgb, rgbToCmyk } from "./converters/cmyk";
import { hsvToRgb, rgbToHsv } from "./converters/hsv";
import { cssColorCoordsConverter } from "./cssColors/cssColorCoordsConverter";

/** Coordinates with any channel count (cmyk has 4), `null` is a missing component */
type ColorCoordsN = (number | null)[];

/** Defines conversion functions between a non-CSS color model and sRGB (0 to 1). */
type NonCssColorModelSpec = {
  toSrgb: (c: number[]) => Vector3DA;
  fromSrgb: (rgb: Vector3DA) => ColorCoordsN;
};

const COLOR_MODELS: Record<NonCssColorSpace, NonCssColorModelSpec> = {
  hsv: {
    toSrgb: (c) => hsvToRgb(c as Vector3DA),
    fromSrgb: rgbToHsv,
  },
  cmyk: {
    toSrgb: (c) => cmykToRgb(c as Vector4DA),
    fromSrgb: rgbToCmyk,
  },
};

const isCss = (s: ColorSpace): s is CssColorSpace => !(s in COLOR_MODELS);

/**
 * Converts coordinates between any two color spaces.
 * Uses {@link cssColorCoordsConverter} when both are CSS spaces, otherwise goes through sRGB
 * and the extra models. Non-CSS models can't hold out of gamut colors, those are clipped.
 */
export function colorCoordsConverter(
  {
    space: from,
    coords,
    alpha = 1,
  }: { space: ColorSpace; coords: ColorCoordsN; alpha?: number | null },
  to: ColorSpace,
): ColorCoordsN {
  if (from === to) return coords;
  if (isCss(from) && isCss(to))
    return cssColorCoordsConverter(
      { space: from, coords: coords as ColorCoords, alpha },
      to,
    );

  // 1. source -> srgb
  const srgb: Vector3DA = isCss(from)
    ? (cssColorCoordsConverter(
        { space: from, coords: coords as ColorCoords, alpha },
        "srgb",
      ).map((v) => v ?? 0) as Vector3DA)
    : COLOR_MODELS[from].toSrgb(coords.map((v) => v ?? 0));

  // 2. srgb -> target
  if (isCss(to))
    return cssColorCoordsConverter({ space: "srgb", coords: srgb, alpha }, to);
  return COLOR_MODELS[to].fromSrgb(
    srgb.map((v) => clamp(0, v, 1)) as Vector3DA,
  );
}
