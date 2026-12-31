import { ts } from "ts-morph";
import type { Context } from "../../../types.js";
import { isExported } from "../../../utils/isExported.js";
import {
  EMPTY_DEF,
  extractJsDocTags,
  fenceToCodeblock,
  RE_FENCE,
  RE_JS_TAG_LINE,
  RE_LEADING_EXPORT,
  RE_NEWLINE,
  RE_PIPE,
  RE_WHITESPACE,
} from "../../transformers.utils.js";
import type {
  AutoTypeDefResolvedPropEntry,
  AutoTypeDefResolvedTarget,
  AutoTypeDefResolvedTypeProps,
} from "./autoTypeDef.types.js";
import { cleanTypeText, getMainDescription } from "./autoTypeDef.utils.js";
import {
  renderExpressionWithTypeArgs,
  renderTypeWithLinks,
} from "./autoTypeDef.utils.render.js";

function findTarget(
  sourceFile: ts.SourceFile,
  typeName: string,
  checker: ts.TypeChecker,
): { symbol: ts.Symbol; node: AutoTypeDefResolvedTarget["node"] } | null {
  let found: {
    symbol: ts.Symbol;
    node: AutoTypeDefResolvedTarget["node"];
  } | null = null;

  ts.forEachChild(sourceFile, (node) => {
    if (found) return;

    // Named type-like declarations
    if (
      (ts.isInterfaceDeclaration(node) ||
        ts.isTypeAliasDeclaration(node) ||
        ts.isFunctionDeclaration(node)) &&
      node.name?.text === typeName &&
      isExported(node)
    ) {
      const symbol = checker.getSymbolAtLocation(node.name);
      if (symbol) found = { symbol, node };
      return;
    }

    // `export const foo = ...`
    if (ts.isVariableStatement(node) && isExported(node)) {
      for (const decl of node.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.name.text === typeName) {
          const symbol = checker.getSymbolAtLocation(decl.name);
          if (symbol) found = { symbol, node: decl };
          return;
        }
      }
    }
  });

  return found;
}

/** Return the declared source text for a prop type, falling back to resolved. */
function getPropTypeText(
  symbol: ts.Symbol,
  checker: ts.TypeChecker,
  context: Context,
): string {
  const decl = symbol.valueDeclaration ?? symbol.getDeclarations()?.[0];
  if (decl && ts.isPropertySignature(decl) && decl.type) {
    // drop the leading `|` of multiline unions
    return renderTypeWithLinks(decl.type, checker, context)
      .replace(/^\s*\\\|\s*/, "")
      .trim();
  }
  const t = decl
    ? checker.getTypeOfSymbolAtLocation(symbol, decl)
    : checker.getDeclaredTypeOfSymbol(symbol);
  const raw = checker.typeToString(t, decl, ts.TypeFormatFlags.NoTruncation);
  return cleanTypeText(raw).trim();
}

/** Extracts and formats the raw JSDoc description of a symbol, stripping block
 * tags handled separately (`@default`, `@deprecated`, and `@internal`) while
 * preserving all other tags and converting code fences for Markdown table output. */
function getPropDescription(symbol: ts.Symbol): string {
  const decl = symbol.valueDeclaration ?? symbol.getDeclarations()?.[0];
  const jsDoc =
    decl && ts.getJSDocCommentsAndTags(decl).filter(ts.isJSDoc).pop();
  if (!jsDoc) return EMPTY_DEF;

  /** Tags `resolveProp` consumes itself, every other tag is left in the description as written */
  const consumedTags = new Set(["default", "deprecated", "internal"]);

  return (
    jsDoc
      .getText()
      .replace(/^\/\*\*|\*\/$/g, "")
      .split("\n")
      .map((l) => l.replace(RE_JS_TAG_LINE, ""))
      .join("\n")
      // Split before every block tag (an @ that isn't part of an inline {@link})
      .split(/(?=(?<!\{)@\w+)/)
      .filter((part) => !consumedTags.has(/^@(\w+)/.exec(part)?.[1] ?? ""))
      .join("")
      .replace(RE_FENCE, (m) => fenceToCodeblock(m))
      .replace(RE_FENCE, "")
      .replace(RE_NEWLINE, " ")
      .replace(RE_PIPE, "\\|")
      .replace(RE_WHITESPACE, " ")
      .trim()
  );
}
/** Resolves a single prop */
function resolveProp(
  symbol: ts.Symbol,
  checker: ts.TypeChecker,
  context: Context,
) {
  const tags = extractJsDocTags(symbol);
  if ("internal" in tags) return [];
  return [
    {
      name: symbol.getName(),
      type: getPropTypeText(symbol, checker, context),
      required: !(symbol.flags & ts.SymbolFlags.Optional),
      description: getPropDescription(symbol),
      default: tags.default ?? EMPTY_DEF,
      ...(tags.deprecated !== undefined && { deprecated: tags.deprecated }),
    },
  ];
}

/** Resolves all the props of the interface type */
function resolveProps(
  members: ts.NodeArray<ts.TypeElement>,
  checker: ts.TypeChecker,
  context: Context,
): AutoTypeDefResolvedPropEntry[] {
  return members
    .map((m) => (m.name ? checker.getSymbolAtLocation(m.name) : undefined))
    .filter((s): s is ts.Symbol => !!s)
    .filter((s) =>
      // get declarations of non node_modules packages so locally scoped packages
      s
        .getDeclarations()
        ?.every((d) => !d.getSourceFile().fileName.includes("node_modules")),
    )
    .flatMap((s) => resolveProp(s, checker, context));
}

/** Resolves the extended types of a interface that is extended, `interface T extends S {}` */
function resolveExtends(
  decl: ts.InterfaceDeclaration,
  checker: ts.TypeChecker,
  context: Context,
): AutoTypeDefResolvedTypeProps["extendsTypes"] {
  return (decl.heritageClauses ?? [])
    .filter((h) => h.token === ts.SyntaxKind.ExtendsKeyword)
    .flatMap((h) =>
      h.types.map((t) => ({
        rendered: renderExpressionWithTypeArgs(t, checker, context),
      })),
    );
}

function resolveFunction(
  target: AutoTypeDefResolvedTarget,
  mainDescription: string,
  typeName: string,
): AutoTypeDefResolvedTypeProps | null {
  const type = target.checker.getTypeOfSymbolAtLocation(
    target.symbol,
    target.node,
  );
  const firstSignature = type.getCallSignatures()[0];
  if (!firstSignature) return null;

  const signature = target.checker.signatureToString(
    firstSignature,
    target.node,
    ts.TypeFormatFlags.NoTruncation,
  );
  return {
    mainDescription,
    kind: "function",
    code: "",
    signature: `function ${typeName}${signature}`,
    extendsTypes: [],
    result: [],
  };
}

function resolveAlias(
  target: AutoTypeDefResolvedTarget,
  mainDescription: string,
): AutoTypeDefResolvedTypeProps {
  return {
    mainDescription,
    kind: "type",
    extendsTypes: [],
    code: (target.node as ts.TypeAliasDeclaration)
      .getText()
      .replace(RE_LEADING_EXPORT, ""),
    signature: "",
    result: [],
  };
}

function resolveInterface(
  decl: ts.InterfaceDeclaration | ts.TypeLiteralNode,
  target: AutoTypeDefResolvedTarget,
  mainDescription: string,
  context: Context,
): AutoTypeDefResolvedTypeProps {
  const members = ts.isInterfaceDeclaration(decl) ? decl.members : decl.members;
  return {
    mainDescription,
    kind: "interface",
    code: "",
    signature: "",
    extendsTypes: ts.isInterfaceDeclaration(decl)
      ? resolveExtends(decl, target.checker, context)
      : [],
    result: resolveProps(members, target.checker, context),
  };
}

export function resolveTypeProps(
  typesPath: string,
  typeName: string,
  context: Context,
): AutoTypeDefResolvedTypeProps | null {
  const { tsProject } = context;
  const program = tsProject.getProgram().compilerObject;
  const checker = program.getTypeChecker();
  const sourceFile = program.getSourceFile(typesPath);
  if (!sourceFile) return null;

  const found = findTarget(sourceFile, typeName, checker);
  if (!found) return null;

  const target: AutoTypeDefResolvedTarget = { ...found, sourceFile, checker };
  const mainDescription = getMainDescription(
    target.symbol,
    target.node,
    sourceFile,
    checker,
  );

  // Callable? (function declarations, arrow/function-expression/typed consts)
  const callable = resolveFunction(target, mainDescription, typeName);
  if (callable) return callable;

  // Type alias?
  if (ts.isTypeAliasDeclaration(target.node)) {
    return ts.isTypeLiteralNode(target.node.type)
      ? resolveInterface(target.node.type, target, mainDescription, context)
      : resolveAlias(target, mainDescription);
  }

  // Interface
  if (ts.isInterfaceDeclaration(target.node)) {
    return resolveInterface(target.node, target, mainDescription, context);
  }

  return null;
}
