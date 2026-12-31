import { fitAnsiLine } from "./fitAnsiLine.js";
import { getAnsiAwareWidth } from "./getAnsiAwareWidth.js";

interface BoxOptions {
  /** Padding around the text */
  padding?: number;
  /** Maximum width a text can be before it overflows */
  maxWidth?: number;
  /** Whether to wrap the text or truncate(...) when overflowing */
  overflow?: "wrap" | "truncate";
}
/**
 * Draws a Unicode border around text.
 *
 * @warning
 * Lines that exceed the available width lose their ANSI colors
 * and styles, whether they are wrapped or truncated. Lines that fit keep them.
 *
 * @param text - Content to box; may be multi-line and contain ANSI colors.
 * @param options - Layout options.
 * @returns The boxed text, joined with `\n`.
 */
export function drawAnsiBox(text: string, options: BoxOptions = {}): string {
  const padding = Math.max(0, options.padding ?? 1);
  const overflow = options.overflow ?? "wrap";

  // 1. Detect terminal width (fallback to 80 if piped/non-TTY)
  const terminalCols = process.stdout.columns || 80;
  const maxBoxWidth = Math.min(options.maxWidth ?? terminalCols, terminalCols);

  // 2. Subtract 2 for left/right borders ('│') and padding on both sides
  const maxInnerWidth = Math.max(1, maxBoxWidth - 2 - padding * 2);

  const normalized = text.replace(/\r\n?/g, "\n").replace(/\t/g, "    ");
  // 3. Process lines with overflow protection
  const fittedLines = normalized
    .split("\n")
    .flatMap((line) => fitAnsiLine(line, maxInnerWidth, overflow));

  // 4. Size box to the longest fitted line
  const contentWidth = Math.max(
    ...fittedLines.map((l) => getAnsiAwareWidth(l)),
  );
  const innerBoxWidth = contentWidth + padding * 2;
  const padStr = " ".repeat(padding);

  const top = `┌${"─".repeat(innerBoxWidth)}┐`;
  const bottom = `└${"─".repeat(innerBoxWidth)}┘`;
  const body = fittedLines.map((line) => {
    const rightSpace = " ".repeat(contentWidth - getAnsiAwareWidth(line));
    const reset = line.includes("\x1B") ? "\x1B[0m" : "";
    return `│${padStr}${line}${reset}${rightSpace}${padStr}│`;
  });

  return [top, ...body, bottom].join("\n");
}
