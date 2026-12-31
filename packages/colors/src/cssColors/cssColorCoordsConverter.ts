import type { ColorCoords, CssColorSpace, Vector3DA } from "@cubicsui/types";
import { clampNullable } from "@cubicsui/utils";
import { CSS_COLOR_MODELS, type CssColorModel } from "./cssColorModels";
import type { CssParsedColor } from "./cssColorParser";

function modelOf(s: CssColorSpace): CssColorModel {
  return s === "rgb" ? "srgb" : s === "xyz" ? "xyz-d65" : s;
}

export function cssColorCoordsConverter(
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
    ? (out.map((v) => clampNullable(0, v, 1)) as ColorCoords)
    : out;
}
