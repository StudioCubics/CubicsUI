import path from "node:path";
import { ts } from "ts-morph";

import type { Context, MDXTagTransformer } from "../../types.js";

interface PropEntry {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default: string;
  deprecated?: string;
}
/** Reads the leading JSDoc of a node as plain text, excluding @tags */
function getLeadingJsDoc(node: ts.Node, sourceFile: ts.SourceFile): string {
  const ranges =
    ts.getLeadingCommentRanges(sourceFile.text, node.getFullStart()) ?? [];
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
interface ResolvedTypeProps {
  mainDescription: string;
  /** "interface" renders as a table, "type" renders as a code block */
  kind: "interface" | "type";
  /** Source text of the declaration, only set for kind "type" */
  code: string;
  result: PropEntry[];
}
/**
 * Resolves the props of a type by name from a TypeScript file.
 * Returns null if the type cannot be found.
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

  // Walk top-level exports to find the named type/interface
  let targetSymbol: ts.Symbol | undefined;
  let targetNode: ts.InterfaceDeclaration | ts.TypeAliasDeclaration | undefined;

  ts.forEachChild(sourceFile, (node) => {
    if (
      (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) &&
      ts.isIdentifier(node.name) &&
      node.name.text === typeName
      // isExported(node)
    ) {
      targetSymbol = checker.getSymbolAtLocation(node.name);
      targetNode = node;
    }
  });

  if (!targetSymbol || !targetNode) return null;
  const mainDescription =
    ts
      .displayPartsToString(targetSymbol.getDocumentationComment(checker))
      .trim() || getLeadingJsDoc(targetNode, sourceFile);

  // Only interfaces become a table, everything else is shown as source
  if (ts.isTypeAliasDeclaration(targetNode)) {
    return {
      mainDescription,
      kind: "type",
      code: targetNode.getText().replace(/^export\s+/, ""),
      result: [],
    };
  }

  const type = checker.getDeclaredTypeOfSymbol(targetSymbol);
  const props = type.getProperties();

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
    result,
  };
}

/** Generate a markdown props table from TypeScript compiler API output */
function buildPropsTable(
  typesPath: string,
  typeName: string,
  context: Context,
): string {
  try {
    const { mainDescription, result, kind, code } =
      resolveTypeProps(typesPath, typeName, context) ?? {};
    if (kind === "type" && code) {
      return [mainDescription, "```ts", code, "```"].join("\n");
    }
    if (!result || result.length === 0) return "";

    const rows = result.map((p) => {
      const type = p.type.replace(/\|/g, "\\|"); // escape pipes in MDX tables
      // const required = p.required ? "✓" : "";
      return `| **${p.name}** | \`${type}\` | \`${p.default}\` | ${p.description} |`;
    });

    return [
      mainDescription,
      "| Prop | Type | Default | Description |",
      "|------|------|---------|-------------|",
      ...rows,
    ].join("\n");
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
  const relativePath = attrs.path as string;
  const typeName = attrs.name as string;

  if (!relativePath || !typeName) {
    console.warn(`<auto-type-def/> Missing required attrs in ${mdxPath}`);
    return "";
  }

  const absolutePath = path.resolve(path.dirname(mdxPath), relativePath);
  return buildPropsTable(absolutePath, typeName, context);
};
