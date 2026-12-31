import type { Vector3DA } from "../Geometry/Geometry";

/**
 * Three color channel values in canonical units, `null` marks a missing component.
 *
 * Units per color model:
 * - `rgb` and other RGB-based spaces: channels from 0 to 1
 * - `hsl`, `hwb`: hue in degrees (0 to 360), the other two from 0 to 1
 * - `lab`: L from 0 to 100, `a` and `b` unbounded
 * - `lch`: L from 0 to 100, chroma from 0 (about 150 max), hue in degrees
 * - `oklab`: L from 0 to 1, `a` and `b` about -0.4 to 0.4
 * - `oklch`: L from 0 to 1, chroma from 0 (about 0.4 max), hue in degrees
 * - `xyz`: unbounded, Y is 1 for white
 *
 * A hue is `null` when the color is achromatic.
 */
export type ColorCoords = Vector3DA<number | null>;
