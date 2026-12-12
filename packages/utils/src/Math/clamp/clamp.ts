import type { Vector3DA } from "@cubicsui/types";

/** Clamps value between min and max
 * @param {number} min The minimum limit of the value
 * @param {number} v The value
 * @param {number} max The maximum limit of the value
 */
export function clamp(min: number, v: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}
/** Clamps value between min and max and allows null
 * @param {number} min The minimum limit of the value
 * @param {number|null} v The value
 * @param {number} max The maximum limit of the value
 */
export function clampNullable(
  min: number,
  v: number | null,
  max: number,
): number | null {
  return v === null ? null : clamp(min, v, max);
}
/**
 * Clamps all elements in a {@link Vector3DA}
 * @param {number} min The minimum limit of the value
 * @param {Vector3DA} vec The 3d vector
 * @param {number} max The maximum limit of the value
 */
export function clampVector3DA(
  min: number,
  vec: Vector3DA,
  max: number,
): Vector3DA {
  return vec.map((v) => clamp(min, v, max)) as Vector3DA;
}
