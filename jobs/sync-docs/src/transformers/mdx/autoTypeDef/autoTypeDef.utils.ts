import type { AttributeValue } from "@cubicsui/types";
import { ts } from "ts-morph";
import type { Context } from "../../../types.js";
import {
  RE_AT_TAG,
  RE_JS_TAG_LINE,
  RE_WHITESPACE,
} from "../../transformers.utils.js";
import type {
  AutoTypeDefAttrs,
  AutoTypeDefHeadingLevels,
} from "./autoTypeDef.types.js";
import {
  renderAlias,
  renderExtends,
  renderFunction,
  renderHeading,
  renderInterface,
} from "./autoTypeDef.utils.render.js";
import { resolveTypeProps } from "./autoTypeDef.utils.resolve.js";

export const AUTOTYPEDEF_HEADING_LEVELS: readonly AutoTypeDefHeadingLevels[] = [
  1, 2, 3, 4, 5, 6,
];

/** Validates the `<auto-type-def/>` attrs */
export function isAutoTypeDefAttrs(
  attrs: Record<string, AttributeValue>,
): attrs is AutoTypeDefAttrs {
  const hasString = (k: string) =>
    typeof attrs[k] === "string" && (attrs[k] as string) !== "";
  const validHeading = (l: AutoTypeDefHeadingLevels) => {
    const v = attrs[`h${l}`];
    return v === undefined || typeof v === "boolean";
  };
  return (
    hasString("path") &&
    hasString("name") &&
    AUTOTYPEDEF_HEADING_LEVELS.every(validHeading)
  );
}

/** Last provided h1..h6 flag wins. */
export function getHeadingLevel(
  attrs: Record<string, AttributeValue>,
): AutoTypeDefHeadingLevels | undefined {
  let level: AutoTypeDefHeadingLevels | undefined;
  for (const key of Object.keys(attrs)) {
    const match = /^h([1-6])$/.exec(key);
    if (match && attrs[key] === true) {
      level = Number(match[1]) as AutoTypeDefHeadingLevels;
    }
  }
  return level;
}

/** Reads the leading JSDoc of a node as plain text, excluding @tags. */
function getLeadingJsDoc(node: ts.Node, sourceFile: ts.SourceFile): string {
  // JSDoc on `export const foo = ...` lives on the VariableStatement
  const docNode = ts.isVariableDeclaration(node) ? node.parent.parent : node;
  const ranges =
    ts.getLeadingCommentRanges(sourceFile.text, docNode.getFullStart()) ?? [];
  const range = ranges
    .filter((r) => sourceFile.text.startsWith("/**", r.pos))
    .pop();
  if (!range) return "";

  const lines = sourceFile.text
    .slice(range.pos, range.end)
    .replace(/^\/\*\*|\*\/$/g, "")
    .split("\n")
    .map((l) => l.replace(RE_JS_TAG_LINE, "").trim());

  const tagIndex = lines.findIndex((l) => RE_AT_TAG.test(l));
  return (tagIndex === -1 ? lines : lines.slice(0, tagIndex))
    .join(" ")
    .replace(RE_WHITESPACE, " ")
    .trim();
}

/** Gets the jsdoc of the symbol if it has any */
export function getMainDescription(
  symbol: ts.Symbol,
  node: ts.Node,
  sourceFile: ts.SourceFile,
  checker: ts.TypeChecker,
): string {
  const fromSymbol = ts
    .displayPartsToString(symbol.getDocumentationComment(checker))
    .trim();
  return fromSymbol || getLeadingJsDoc(node, sourceFile);
}

/** Builds the props display for the type */
export function buildPropsDisplay(
  typesPath: string,
  typeName: string,
  headingLevel: number,
  context: Context,
): string {
  try {
    const resolved = resolveTypeProps(typesPath, typeName, context);
    if (!resolved) return "";

    const heading = renderHeading(typeName, headingLevel);
    const extendsLine = renderExtends(resolved.extendsTypes);

    switch (resolved.kind) {
      case "function":
        return resolved.signature
          ? renderFunction(resolved, heading, extendsLine)
          : "";
      case "type":
        return resolved.code ? renderAlias(resolved, heading, extendsLine) : "";
      case "interface":
        return renderInterface(resolved, heading, extendsLine);
    }
  } catch (e) {
    console.error("buildPropsTable error:", e);
    return "";
  }
}

/** Checks if the ts.Symbol is locally scoped to context.pkgScope or is imported from local file using "./" or "../" */
export function isLocalSymbol(
  id: ts.Identifier,
  checker: ts.TypeChecker,
  context: Context,
): boolean {
  const spec = getModuleSpecifier(id, checker);
  if (spec === "") return true; // declared in the same file
  if (spec === undefined) return false; // external / unresolvable
  if (spec === context.pkgScope || spec.startsWith(`${context.pkgScope}/`)) {
    return true; // @cubicsui/*
  }
  if (spec.startsWith("./") || spec.startsWith("../")) {
    return true; // relatived
  }
  return false; // react, lodash, node:*, typescript, ...
}

/**
 * Returns "" for same file declarations and undefined for unresolvable ones
 *
 * Handles:
 * ```
 *   import { Foo } from "./foo";
 *   import type { Foo } from "@cubicsui/utils";
 *   import * as React from "react";
 *   import Foo from "./foo";
 * ```
 */
function getModuleSpecifier(
  id: ts.Identifier,
  checker: ts.TypeChecker,
): string | undefined {
  const symbol = checker.getSymbolAtLocation(id);
  if (!symbol) return undefined;

  // Case A: `id` is the imported name (`import { Foo } from "…"`).
  //         The symbol's declaration IS the ImportSpecifier.
  // Case B: `id` is a usage site (`extends Foo`).
  //         The symbol's declaration is still the ImportSpecifier,
  //         because imports are what introduce the symbol.
  const importDecl = findImportForSymbol(symbol);
  if (importDecl) {
    const spec = importDecl.moduleSpecifier;
    return ts.isStringLiteral(spec) ? spec.text : undefined;
  }

  // Case C: not imported   declared in the same file, or unresolvable.
  let target = symbol;
  if (target.flags & ts.SymbolFlags.Alias) {
    target = checker.getAliasedSymbol(target);
  }
  const decl = target.getDeclarations()?.[0];
  if (!decl) return undefined;
  return decl.getSourceFile() === id.getSourceFile() ? "" : undefined;
}

function findImportForSymbol(
  symbol: ts.Symbol,
): ts.ImportDeclaration | undefined {
  // The import specifier is one of the symbol's declarations
  for (const decl of symbol.getDeclarations() ?? []) {
    // import { Foo } from "…"
    if (ts.isImportSpecifier(decl)) {
      const clause = decl.parent.parent; // NamedImports -> ImportClause
      const importDecl = clause.parent; // -> ImportDeclaration
      return ts.isImportDeclaration(importDecl) ? importDecl : undefined;
    }
    // import * as Foo from "…"
    if (ts.isNamespaceImport(decl)) {
      const clause = decl.parent;
      const importDecl = clause.parent;
      return ts.isImportDeclaration(importDecl) ? importDecl : undefined;
    }
    // import Foo from "…"  (default)
    if (ts.isImportClause(decl) && decl.name) {
      const importDecl = decl.parent;
      return ts.isImportDeclaration(importDecl) ? importDecl : undefined;
    }
  }
  return undefined;
}

// getText() keeps the source formatting (newlines/indent), collapse it so it stays on one line,
// then escape what MDX would parse as JSX/expressions now that it's not inside a code span
// (`|` would also split a table cell, the rest would be read as markdown formatting)
export function cleanTypeText(s: string) {
  return s
    .replace(RE_WHITESPACE, " ")
    .replace(/<\s+/g, "<")
    .replace(/\s+>/g, ">")
    .replace(/[<>{}|*_`]/g, "\\$&");
}
