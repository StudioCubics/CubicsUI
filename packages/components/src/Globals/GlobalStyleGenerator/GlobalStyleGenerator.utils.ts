import type { GlobalCssVars } from "../GlobalCssVars/GlobalCssVars.types";
import {
  buildGlobalStyles,
  GROUPS,
  toVarName,
} from "../GlobalCssVars/GlobalCssVars.utils";
import type {
  Field,
  FieldKind,
  FieldsByGroup,
  FieldsConfig,
} from "./GlobalStyleGenerator.types";

const color: FieldKind = { kind: "color" };
const text: FieldKind = { kind: "text" };
const derived: FieldKind = { kind: "derived" };
const num = (step = 1): FieldKind => ({ kind: "number", step });
const len = (unit: string, step = 1): FieldKind => ({
  kind: "length",
  unit,
  step,
});

const FIELDS: FieldsConfig = {
  color: {
    primary: color,
    onPrimary: color,
    primaryContainer: color,
    onPrimaryContainer: color,
    secondary: color,
    onSecondary: color,
    secondaryContainer: color,
    onSecondaryContainer: color,
    tertiary: color,
    onTertiary: color,
    tertiaryContainer: color,
    onTertiaryContainer: color,
    error: color,
    onError: color,
    errorContainer: color,
    onErrorContainer: color,
    warn: color,
    onWarn: color,
    warnContainer: color,
    onWarnContainer: color,
    success: color,
    onSuccess: color,
    successContainer: color,
    onSuccessContainer: color,
    background: color,
    onBackground: color,
    onBackgroundLow: color,
    surface: color,
    onSurface: color,
    surfaceHigh: color,
    surfaceHighest: color,
    surfaceDim: color,
    surfaceBright: color,
    outline: color,
    focus: color,
    // color-mix() based
    inputSurface: derived,
    primaryAlpha: derived,
    secondaryAlpha: derived,
    tertiaryAlpha: derived,
    errorAlpha: derived,
    warnAlpha: derived,
    successAlpha: derived,
    // 8-digit hex with alpha, color input can't represent it
    shadow: text,
    scrim: text,
  },
  // Only the base unit is editable, the rest are calc() multiples of it
  gap: {
    1: len("px"),
    2: derived,
    3: derived,
    4: derived,
    5: derived,
    6: derived,
    7: derived,
    8: derived,
    10: derived,
    12: derived,
    14: derived,
    16: derived,
    20: derived,
    24: derived,
    32: derived,
  },
  br: {
    xs: len("px", 0.1),
    sm: len("px", 0.1),
    md: len("px", 0.1),
    lg: len("px", 0.1),
    xl: len("px", 0.1),
    pill: len("px", 1),
  },
  font: { h: text, p: text, c: text },
  fs: {
    xs: len("rem", 0.025),
    sm: len("rem", 0.025),
    md: len("rem", 0.025),
    lg: len("rem", 0.025),
    xl: len("rem", 0.025),
    xl2: len("rem", 0.025),
    xl3: len("rem", 0.025),
    xl4: len("rem", 0.025),
    xl5: len("rem", 0.025),
    xl6: len("rem", 0.025),
    xl7: len("rem", 0.025),
    xl8: len("rem", 0.025),
    xl9: len("rem", 0.025),
    // clamp() expressions, edited as text
    caption: text,
    code: text,
    body2: text,
    body: text,
    subtitle: text,
    h6: text,
    h5: text,
    h4: text,
    h3: text,
    h2: text,
    h1: text,
    display: text,
    hero: text,
  },
  lh: {
    none: num(0.025),
    tight: num(0.025),
    snug: num(0.025),
    normal: num(0.025),
    relaxed: num(0.025),
    loose: num(0.025),
  },
  transition: {
    tf: text,
    time: len("s", 0.05),
    timeSlow: len("s", 0.05),
    timeFast: len("s", 0.05),
  },
  blur: { heavy: len("px"), light: len("px"), gradient: len("px") },
  zi: { header: num(), drawer: num(), modal: num() },
  misc: {
    columnGridSize: len("%", 0.01),
    borderWidth: len("px", 0.5),
    iconStrokeWidth: len("px", 0.1),
    gr: num(0.001),
    focusRing: text,
    pointerLightSize: len("px", 10),
    headerHeight: text,
    headerSecondaryHeight: text,
  },
};

// Flat list of editable fields with their resolved CSS var name
const groupEntries = Object.entries(FIELDS) as [
  keyof GlobalCssVars,
  Record<string, FieldKind>,
][];

// Normalizes any CSS color (hex, hsl, ...) to #rrggbb for <input type="color">
function toHex(value: string): string {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return "#000000";
  ctx.fillStyle = "#000000";
  ctx.fillStyle = value;
  return ctx.fillStyle;
}

// Reads the current computed value of every editable var through buildGlobalStyles
export function readValues(allFields: Field[]): Record<string, string> {
  const styles = buildGlobalStyles(
    getComputedStyle(document.documentElement),
  ) as unknown as Record<string, Record<string, string | number | undefined>>;
  const out: Record<string, string> = {};
  for (const f of allFields) {
    const raw = String(styles[f.group][f.key] ?? "");
    if (f.kind === "color") out[f.name] = toHex(raw);
    else if (f.kind === "length") out[f.name] = String(parseFloat(raw) || 0);
    else out[f.name] = raw;
  }
  return out;
}

export function getFields(): {
  fieldsByGroup: FieldsByGroup;
  allFields: Field[];
} {
  const fieldsByGroup: FieldsByGroup = [];
  const allFields: Field[] = [];

  for (const [group, record] of groupEntries) {
    const fields: Field[] = [];

    for (const [key, f] of Object.entries(record)) {
      if (f.kind === "derived") continue;
      fields.push({
        ...f,
        group,
        key,
        name: toVarName(GROUPS[group].prefix, key),
      } as Field);
    }

    fieldsByGroup.push({ group, fields });
    allFields.push(...fields);
  }
  return { fieldsByGroup, allFields };
}
