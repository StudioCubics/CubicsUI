import { ts } from "ts-morph";
import type { Context } from "../../../types.js";
import {
  block,
  TS_UTILITY_TYPES,
  wrapWithBold,
  wrapWithLinkTag,
} from "../../transformers.utils.js";
import type {
  AutoTypeDefResolvedPropEntry,
  AutoTypeDefResolvedTypeProps,
} from "./autoTypeDef.types.js";
import { cleanTypeText, isLocalSymbol } from "./autoTypeDef.utils.js";

function buildPropsTable(result: AutoTypeDefResolvedPropEntry[]): string[] {
  if (!result.length) return [];
  return [
    "| Prop | Type | Default | Description |",
    "|------|------|---------|-------------|",
    ...result.map((row) => {
      return `| **${row.name}** | ${row.type} | \`${row.default}\` | ${row.description} |`;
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
    ? `*extends*\n - ${extendsTypes.map((e) => e.rendered).join("\n - ")}\n`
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

/** Renders the source text of a type node, wrapping local type references in `{@link}` */
export function renderTypeWithLinks(
  node: ts.Node,
  checker: ts.TypeChecker,
  context: Context,
): string {
  // Every local, non-utility type reference in the node, nested ones included
  const ids: ts.Identifier[] = [];
  const visit = (n: ts.Node) => {
    const id = ts.isExpressionWithTypeArguments(n)
      ? n.expression
      : ts.isTypeReferenceNode(n)
        ? n.typeName
        : undefined;
    if (
      id &&
      ts.isIdentifier(id) &&
      !TS_UTILITY_TYPES.has(id.text) &&
      // generic params like `T` have no docs page
      !(
        (checker.getSymbolAtLocation(id)?.flags ?? 0) &
        ts.SymbolFlags.TypeParameter
      ) &&
      isLocalSymbol(id, checker, context)
    ) {
      ids.push(id);
    }
    ts.forEachChild(n, visit);
  };
  visit(node);

  // Link tags go between the cleaned text: **Omit\<{@link Foo}, "a" | "b"\>**
  const text = node.getText();
  const offset = node.getStart();
  let out = "";
  let last = 0;
  for (const id of ids) {
    out +=
      cleanTypeText(text.slice(last, id.getStart() - offset)) +
      wrapWithLinkTag(id.text, "code");
    last = id.getEnd() - offset;
  }
  return out + cleanTypeText(text.slice(last));
}

export function renderExpressionWithTypeArgs(
  node: ts.ExpressionWithTypeArguments,
  checker: ts.TypeChecker,
  context: Context,
): string {
  return wrapWithBold(renderTypeWithLinks(node, checker, context));
}
