import type { Vector3DA } from "@cubicsui/types";
import { hslToRgb } from "./hsl";

/** Converts HWB values to gamma-encoded sRGB. */
export function hwbToRgb([h, w, b]: Vector3DA): Vector3DA {
  if (w + b >= 1) {
    const gray = w / (w + b);
    return [gray, gray, gray];
  }
  return hslToRgb([h, 1, 0.5]).map((v) => v * (1 - w - b) + w) as Vector3DA;
}
