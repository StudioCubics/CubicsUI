import type { KeyboardEventKeyValue } from "../KeyboardEventKey/KeyboardEventKey";

/** Represents keyboard input in one of three forms:
 * - A single key.
 * - An array of keys representing a combination.
 * - A nested array of key combinations representing alternatives.
 * @template T - The allowed key value type. Defaults to {@link KeyboardEventKeyValue}.*/
export type KeyboardInput<T = KeyboardEventKeyValue> = T | T[] | T[][];
