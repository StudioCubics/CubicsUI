/** Wraps hue to 0 when `h` reaches 360 */
export function wrapHue(h: number): number {
  return ((h % 360) + 360) % 360;
}
