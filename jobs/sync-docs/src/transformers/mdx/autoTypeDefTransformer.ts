import path from "node:path";
import type { AttributeValue } from "@cubicsui/types";
import { clamp } from "@cubicsui/utils";
import { ts } from "ts-morph";
import type { Context, MDXTagTransformer } from "../../types.js";
import { isExported } from "../../utils/isExported.js";

type HeadingLevels = 1 | 2 | 3 | 4 | 5 | 6;
const headingLevels = [1, 2, 3, 4, 5, 6];

type HeadingFlags = {
  /** Setting a heading level uses that heading element for the heading of the types  */
  [K in HeadingLevels as `h${K}`]?: boolean;
};
interface AutoTypeDefAttrsBase {
  /** The path to the file containing the type */
  path: string;
  /** The name of the type  */
  name: string;
}
type AutoTypeDefAttrs = AutoTypeDefAttrsBase & HeadingFlags;

interface PropEntry {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default: string;
  deprecated?: string;
}

interface ResolvedTypeProps {
  mainDescription: string;
  /** "interface" renders as a table, "type" renders as a code block,
   *  "function" renders a signature code block */
  kind: "interface" | "type" | "function";
  /** Source text of the declaration, only set for kind "type" */
  code: string;
  /** Function signature string, only set for kind "function" */
  signature: string;
  /** Types this interface extends, with the file they are declared in */
  extendsTypes: { name: string; path?: string | undefined }[];
  result: PropEntry[];
}

/** Narrows parsed attrs to the shape `<auto-type-def/>` requires */
function isAutoTypeDefAttrs(
  attrs: Record<string, AttributeValue>,
): attrs is Record<string, AttributeValue> & AutoTypeDefAttrs {
  return (
    typeof attrs.path === "string" &&
    attrs.path !== "" &&
    typeof attrs.name === "string" &&
    attrs.name !== "" &&
    // every provided h1..h6 flag must be a boolean
    headingLevels.every(
      (l) =>
        attrs[`h${l}`] === undefined || typeof attrs[`h${l}`] === "boolean",
    )
  );
}

/** Resolves the heading level from h1..h6 flags, the last one provided wins */
function getHeadingLevel(
  attrs: Record<string, AttributeValue>,
): HeadingLevels | undefined {
  let level: HeadingLevels | undefined;
  for (const key of Object.keys(attrs)) {
    const match = /^h([1-6])$/.exec(key);
    if (match && attrs[key] === true) {
      level = Number(match[1]) as HeadingLevels;
    }
  }
  return level;
}
/** Reads the leading JSDoc of a node as plain text, excluding @tags */
function getLeadingJsDoc(node: ts.Node, sourceFile: ts.SourceFile): string {
  // JSDoc on `export const foo = ...` lives on the VariableStatement,
  // not the VariableDeclaration.
  const docNode = ts.isVariableDeclaration(node)
    ? node.parent.parent // VariableDeclarationList -> VariableStatement
    : node;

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
    .map((l) => l.replace(/^\s*\*?\s?/, "").trim());

  const tagIndex = lines.findIndex((l) => l.startsWith("@"));
  return (tagIndex === -1 ? lines : lines.slice(0, tagIndex))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
/**
 * Extracts JSDoc tags from a symbol into a flat Record<tagName, tagText>.
 */
function extractJsDocTags(symbol: ts.Symbol): Record<string, string> {
  const tags: Record<string, string> = {};

  for (const tag of symbol.getJsDocTags()) {
    tags[tag.name] = tag.text ? ts.displayPartsToString(tag.text).trim() : "";
  }

  return tags;
}
/**
 * Resolves the props of a type by name from a TypeScript file.
 * Returns null if the type cannot be found.
 *
 * Handles interfaces, type aliases, type-literal aliases, function
 * declarations, and const declarations (arrow/function-expression/callable).
 */
export function resolveTypeProps(
  typesPath: string,
  typeName: string,
  context: Context,
): ResolvedTypeProps | null {
  const { tsProject } = context;
  const program = tsProject.getProgram().compilerObject;
  const checker = program.getTypeChecker();
  const sourceFile = program.getSourceFile(typesPath);
  if (!sourceFile) return null;

  // Walk top-level exports to find the named type/interface/function/const
  let targetSymbol: ts.Symbol | undefined;
  let targetNode:
    | ts.InterfaceDeclaration
    | ts.TypeAliasDeclaration
    | ts.FunctionDeclaration
    | ts.VariableDeclaration
    | undefined;

  ts.forEachChild(sourceFile, (node) => {
    // Functions/types: pull the name out first so TS can narrow it cleanly
    if (
      (ts.isInterfaceDeclaration(node) ||
        ts.isTypeAliasDeclaration(node) ||
        ts.isFunctionDeclaration(node)) &&
      node.name !== undefined
    ) {
      const name = node.name; // type: Identifier (narrowed)
      if (name.text === typeName && isExported(node)) {
        targetSymbol = checker.getSymbolAtLocation(name);
        targetNode = node;
        return;
      }
    }

    // export const foo = ...
    if (ts.isVariableStatement(node) && isExported(node)) {
      for (const decl of node.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.name.text === typeName) {
          targetSymbol = checker.getSymbolAtLocation(decl.name);
          targetNode = decl;
          return;
        }
      }
    }
  });

  if (!targetSymbol || !targetNode) return null;
  const mainDescription =
    ts
      .displayPartsToString(targetSymbol.getDocumentationComment(checker))
      .trim() || getLeadingJsDoc(targetNode, sourceFile);

  // ---- function / callable const branch ---------------------------------
  // This covers:
  //   export function clamp(...) {...}
  //   export const clamp = (a, b) => ...
  //   export const clamp = function (a, b) {...}
  //   export const clamp: SomeFnType = ...
  const type = checker.getTypeOfSymbolAtLocation(targetSymbol, targetNode);
  const callSignatures = type.getCallSignatures();

  const firstSignature = callSignatures[0];
  if (firstSignature) {
    const signature = checker.signatureToString(
      firstSignature,
      targetNode,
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
  // ---- interface / type-literal branch ----------------------------------
  // Only interfaces and object literal aliases become a table,
  // everything else is shown as source
  const isTableable =
    ts.isInterfaceDeclaration(targetNode) ||
    (ts.isTypeAliasDeclaration(targetNode) &&
      ts.isTypeLiteralNode(targetNode.type));

  if (!isTableable) {
    // Non-table type alias — render as source code
    if (!ts.isTypeAliasDeclaration(targetNode)) return null;
    return {
      mainDescription,
      kind: "type",
      extendsTypes: [],
      code: targetNode.getText().replace(/^export\s+/, ""),
      signature: "",
      result: [],
    };
  }

  // Only the members declared on this node, so inherited ones aren't merged in
  const members = ts.isInterfaceDeclaration(targetNode)
    ? targetNode.members
    : (targetNode.type as ts.TypeLiteralNode).members;
  const props = members
    .map((m) => (m.name ? checker.getSymbolAtLocation(m.name) : undefined))
    .filter((s): s is ts.Symbol => !!s);
  // Resolve each `extends` to the file declaring it
  const extendsTypes = ts.isInterfaceDeclaration(targetNode)
    ? (targetNode.heritageClauses ?? [])
        .filter((h) => h.token === ts.SyntaxKind.ExtendsKeyword)
        .flatMap((h) =>
          h.types.map((t) => {
            let sym = checker.getSymbolAtLocation(t.expression);
            // follow imports to the real declaration
            if (sym && sym.flags & ts.SymbolFlags.Alias) {
              sym = checker.getAliasedSymbol(sym);
            }
            const file = sym?.getDeclarations()?.[0]?.getSourceFile().fileName;
            const rel = file
              ? path.relative(path.dirname(typesPath), file).replace(/\\/g, "/")
              : undefined;
            return {
              name: t.expression.getText(),
              ...(rel && { path: rel.startsWith(".") ? rel : `./${rel}` }),
            };
          }),
        )
    : [];
  const entries = props
    .filter((prop) => {
      const decls = prop.getDeclarations();
      return decls?.every(
        (d) => !d.getSourceFile().fileName.includes("node_modules"),
      );
    })
    .map((prop) => {
      const tags = extractJsDocTags(prop);

      const description = ts
        .displayPartsToString(prop.getDocumentationComment(checker))
        .trim();

      const required = !(prop.flags & ts.SymbolFlags.Optional);
      // Use the declared type text from source instead of the resolved/expanded type
      let typeStr: string;
      const decl = prop.valueDeclaration ?? prop.getDeclarations()?.[0];
      if (decl && ts.isPropertySignature(decl) && decl.type) {
        typeStr = decl.type.getText();
      } else {
        // fallback to resolved type
        const propType = decl
          ? checker.getTypeOfSymbolAtLocation(prop, decl)
          : checker.getDeclaredTypeOfSymbol(prop);
        typeStr = checker.typeToString(propType);
      }
      // Strip typescript generics using regex fallback for fully resolved strings if necessary
      typeStr = typeStr
        .replace(/<[^>]*>/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const entry: PropEntry = {
        name: prop.getName(),
        type: typeStr,
        required,
        description: description || "—",
        default: tags.default ?? "—",
        ...(tags.deprecated !== undefined && {
          deprecated: tags.deprecated,
        }),
      };

      return { entry, tags };
    });

  const result = entries
    .filter(({ tags }) => !("internal" in tags)) // skip @internal
    .map(({ entry }) => entry);

  return {
    mainDescription,
    kind: "interface",
    code: "",
    signature: "",
    extendsTypes,
    result,
  };
}

/** Generate a markdown props table from TypeScript compiler API output */
function buildPropsDisplay(
  typesPath: string,
  typeName: string,
  headingLevel: number,
  context: Context,
): string {
  try {
    const {
      mainDescription,
      result,
      kind,
      code,
      signature,
      extendsTypes = [],
    } = resolveTypeProps(typesPath, typeName, context) ?? {};
    // Links resolve through {@link}, kept out of the heading so its anchor stays clean
    const extendsLine = extendsTypes.length
      ? `extends ${extendsTypes.map((e) => `{@link ${e.name} \`${e.name}\`}`).join(", ")}\n`
      : "";
    // Heading stays just the type name so its anchor is `#typename`, which links target
    const heading = `${"#".repeat(headingLevel)} \`${typeName}\``;

    if (kind === "function" && signature) {
      return [
        heading,
        extendsLine,
        mainDescription,
        "```ts",
        signature,
        "```",
        "\n",
      ]
        .filter(Boolean)
        .join("\n");
    }

    if (kind === "type" && code) {
      return [heading, extendsLine, mainDescription, "```ts", code, "```", "\n"]
        .filter(Boolean)
        .join("\n");
    }
    if ((!result || result.length === 0) && extendsTypes.length === 0) {
      return "";
    }

    const rows = (result ?? []).map((p) => {
      const type = p.type.replace(/\|/g, "\\|"); // escape pipes in MDX tables
      // const required = p.required ? "✓" : "";
      return `| **${p.name}** | \`${type}\` | \`${p.default}\` | ${p.description} |`;
    });

    return [
      heading,
      extendsLine,
      mainDescription,
      // skip the table when the interface only extends other types
      ...(rows.length
        ? [
            "| Prop | Type | Default | Description |",
            "|------|------|---------|-------------|",
            ...rows,
          ]
        : []),
      "\n",
    ]
      .filter(Boolean)
      .join("\n");
  } catch (e) {
    console.error("❌ buildPropsTable error:", e);
    return "";
  }
}
/**
 * Transforms <auto-type-def/> to a proper mdx table,codeblock or card by taking type info
 * from the file specified in attrs.path based on the attrs.name
 */
export const autoTypeDefTransformer: MDXTagTransformer = (
  attrs,
  mdxPath,
  context,
) => {
  if (!isAutoTypeDefAttrs(attrs)) {
    console.warn(
      `<auto-type-def/> Missing or invalid required attrs in ${mdxPath}: ${[!attrs.path && "path", !attrs.name && "name"].filter(Boolean).join()}`,
    );
    return "";
  }
  const { path: relativePath, name: typeName } = attrs;
  const headingLevel = clamp(1, getHeadingLevel(attrs) ?? 3, 6);

  const absolutePath = path.resolve(path.dirname(mdxPath), relativePath);
  return buildPropsDisplay(absolutePath, typeName, headingLevel, context);
};
