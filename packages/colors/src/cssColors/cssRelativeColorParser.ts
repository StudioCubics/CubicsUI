import type { CssColorFunctionName, CssColorSpace } from "@cubicsui/types";

type RelativeChannel =
  | { type: "keyword"; name: string }
  | { type: "number"; value: number }
  | { type: "percentage"; value: number }
  | { type: "none" }
  | { type: "math"; expression: string };

type RelativeCssColor = {
  function: CssColorFunctionName;
  origin: string;
  colorSpace?: CssColorSpace;
  channels: RelativeChannel[];
  alpha: RelativeChannel | null;
};

const RELATIVE_COLOR_FUNCTIONS = new Set<CssColorFunctionName>([
  "rgb",
  "rgba",
  "hsl",
  "hsla",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
  "color",
]);

const RELATIVE_COLOR_SPACES: Record<string, CssColorSpace> = {
  rgb: "srgb",
  rgba: "srgb",
  hsl: "hsl",
  hsla: "hsl",
  hwb: "hwb",
  lab: "lab",
  lch: "lch",
  oklab: "oklab",
  oklch: "oklch",
};

/**
 * Finds the closing parenthesis matching the opening parenthesis.
 */
function findMatchingParen(input: string, open: number): number {
  let depth = 0;

  for (let i = open; i < input.length; i++) {
    if (input[i] === "(") depth++;
    else if (input[i] === ")") {
      depth--;
      if (depth === 0) return i;
    }
  }

  return -1;
}

/**
 * Splits text on whitespace outside nested parentheses.
 */
function splitRelativeArgs(input: string): string[] {
  const result: string[] = [];
  let depth = 0;
  let start = -1;

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if (char === "(") depth++;
    else if (char === ")") depth--;

    if (/\s/.test(char) && depth === 0) {
      if (start !== -1) {
        result.push(input.slice(start, i));
        start = -1;
      }
    } else if (start === -1) {
      start = i;
    }
  }

  if (start !== -1) result.push(input.slice(start));

  return result;
}

/**
 * Splits relative color arguments from the optional alpha component.
 */
function splitRelativeAlpha(input: string): [string, string | null] {
  let depth = 0;

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if (char === "(") depth++;
    else if (char === ")") depth--;
    else if (char === "/" && depth === 0) {
      return [
        input.slice(0, i).trim(),
        input.slice(i + 1).trim(),
      ];
    }
  }

  return [input.trim(), null];
}

/**
 * Parses a relative color channel.
 */
function parseRelativeChannel(token: string): RelativeChannel {
  const value = token.toLowerCase();

  if (value === "none") {
    return { type: "none" };
  }

  if (/^calc\(.+\)$/i.test(value)) {
    return {
      type: "math",
      expression: value.slice(5, -1),
    };
  }

  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?%$/i.test(value)) {
    return {
      type: "percentage",
      value: parseFloat(value),
    };
  }

  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value)) {
    return {
      type: "number",
      value: Number(value),
    };
  }

  if (/^[a-z][a-z0-9-]*$/i.test(value)) {
    return {
      type: "keyword",
      name: value,
    };
  }

  throw new SyntaxError(`Invalid relative color channel: ${token}`);
}

/**
 * Checks whether a CSS color function uses relative color syntax.
 */
export function isRelativeCssColor(input: string): boolean {
  const match = /^\s*([a-z][a-z0-9-]*)\s*\(/i.exec(input);

  if (!match) return false;

  const functionName = match[1].toLowerCase();

  if (!RELATIVE_COLOR_FUNCTIONS.has(functionName as CssColorFunctionName)) {
    return false;
  }

  const open = input.indexOf("(", match.index + match[1].length);
  const close = findMatchingParen(input, open);

  if (close === -1 || input.slice(close + 1).trim()) {
    return false;
  }

  return /^\s*from\s+/i.test(input.slice(open + 1, close));
}

/**
 * Parses a CSS relative color expression.
 */
export function parseRelativeCssColor(input: string): RelativeCssColor {
  const match = /^\s*([a-z][a-z0-9-]*)\s*\(/i.exec(input);

  if (!match) throw new SyntaxError("Invalid relative color");

  const functionName = match[1].toLowerCase() as CssColorFunctionName;

  if (!RELATIVE_COLOR_FUNCTIONS.has(functionName)) {
    throw new SyntaxError("Unsupported relative color function");
  }

  const open = input.indexOf("(", match.index + match[1].length);
  const close = findMatchingParen(input, open);

  if (close === -1 || input.slice(close + 1).trim()) {
    throw new SyntaxError("Invalid relative color parentheses");
  }

  const body = input.slice(open + 1, close).trim();
  const fromMatch = /^from\s+/i.exec(body);

  if (!fromMatch) throw new SyntaxError("Missing relative color origin");

  const remaining = body.slice(fromMatch[0].length).trim();

  // Extract origin, accounting for nested functions.
  let origin: string;
  let rest: string;

  if (remaining[0] === "(") {
    const end = findMatchingParen(remaining, 0);
    if (end === -1) throw new SyntaxError("Invalid origin color");
    origin = remaining.slice(0, end + 1);
    rest = remaining.slice(end + 1).trim();
  } else {
    const originMatch = /^([^\s,]+(?:\([^)]*\))?)/.exec(remaining);

    if (!originMatch) throw new SyntaxError("Missing origin color");

    origin = originMatch[1];
    rest = remaining.slice(origin.length).trim();
  }

  let colorSpace: CssColorSpace | undefined;

  if (functionName === "color") {
    const spaceMatch = /^([a-z][a-z0-9-]*)\s+/i.exec(rest);

    if (!spaceMatch) throw new SyntaxError("Missing color() color space");

    colorSpace = spaceMatch[1].toLowerCase() as CssColorSpace;
    rest = rest.slice(spaceMatch[0].length).trim();
  } else {
    colorSpace = RELATIVE_COLOR_SPACES[functionName];
  }

  const [channelText, alphaText] = splitRelativeAlpha(rest);
  const channelTokens = splitRelativeArgs(channelText);

  if (channelTokens.length !== 3) {
    throw new SyntaxError("Relative colors require exactly three channels");
  }

  return {
    function: functionName,
    origin,
    colorSpace,
    channels: channelTokens.map(parseRelativeChannel),
    alpha: alphaText === null ? null : parseRelativeChannel(alphaText),
  };
}