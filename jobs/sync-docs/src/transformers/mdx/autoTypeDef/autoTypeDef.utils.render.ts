import { ts } from "ts-morph";
import type { Context } from "../../../types.js";
import {
  block,
  RE_PIPE,
  RE_WHITESPACE,
  TS_UTILITY_TYPES,
  wrapWithInlineCode,
  wrapWithLinkTag,
} from "../../transformers.utils.js";
import type {
  AutoTypeDefResolvedPropEntry,
  AutoTypeDefResolvedTypeProps,
} from "./autoTypeDef.types.js";
import { isLocalSymbol } from "./autoTypeDef.utils.js";

function buildPropsTable(result: AutoTypeDefResolvedPropEntry[]): string[] {
  if (!result.length) return [];
  return [
    "| Prop | Type | Default | Description |",
    "|------|------|---------|-------------|",
    ...result.map((row) => {
      const type = row.type.replace(RE_PIPE, "\\|");
      return `| **${row.name}** | \`${type}\` | \`${row.default}\` | ${row.description} |`;
    }),
  ];
}

export function renderHeading(typeName: string, headingLevel: number): string {
  return `${"#".repeat(headingLevel)} ${typeName}`;
}

export function renderExtends(
  extendsTypes: AutoTypeDefResolvedTypeProps["extendsTypes"],
): string {
  return extendsTypes.length
    ? `extends ${extendsTypes.map((e) => e.rendered).join(", ")}\n`
    : "";
}

export function renderFunction(
  props: AutoTypeDefResolvedTypeProps,
  heading: string,
  extendsLine: string,
): string {
  return block([
    heading,
    extendsLine,
    props.mainDescription,
    "```ts",
    props.signature,
    "```",
    "\n",
  ]);
}

export function renderAlias(
  props: AutoTypeDefResolvedTypeProps,
  heading: string,
  extendsLine: string,
): string {
  return block([
    heading,
    extendsLine,
    props.mainDescription,
    "```ts",
    props.code,
    "```",
    "\n",
  ]);
}

export function renderInterface(
  props: AutoTypeDefResolvedTypeProps,
  heading: string,
  extendsLine: string,
): string {
  if (!props.result.length && !props.extendsTypes.length) return "";

  const table = buildPropsTable(props.result);

  return block([heading, extendsLine, props.mainDescription, ...table, "\n"]);
}

export function renderExpressionWithTypeArgs(
  node: ts.ExpressionWithTypeArguments,
  checker: ts.TypeChecker,
  context: Context,
): string {
  const expr = node.expression;
  const args = node.typeArguments ?? [];
  // getText() keeps the source formatting (newlines/indent), collapse it so it stays on one line
  const text = node
    .getText()
    .replace(RE_WHITESPACE, " ")
    .replace(/<\s+/g, "<")
    .replace(/\s+>/g, ">");

  // Utility wrapper  `extends Omit<...>`, `extends Pick<...>`, etc.
  if (ts.isIdentifier(expr) && TS_UTILITY_TYPES.has(expr.text)) {
    return wrapWithInlineCode(text);
  }

  // Local named type link it
  if (ts.isIdentifier(expr) && isLocalSymbol(expr, checker, context)) {
    const argText = args.length
      ? `<${args.map((a) => a.getText().replace(RE_WHITESPACE, " ")).join(", ")}>`
      : "";
    return `${wrapWithLinkTag(expr.text)}${argText}`;
  }

  // Qualified name or non-local   code
  return wrapWithInlineCode(text);
}
