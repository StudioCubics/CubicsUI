/** Wraps hue to 0deg when reaches 360deg */
export function wrapHue(h: number): number {
  return ((h % 360) + 360) % 360;
}
