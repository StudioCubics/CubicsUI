import fs from "node:fs";
import path from "node:path";
import { toCamelCase } from "@cubicsui/utils";
import { findUp } from "@cubicsui/utils-node";
import { ts } from "ts-morph";
import type { Context } from "../../../types.js";
import { isExported } from "../../../utils/isExported.js";

/** Finds the owning `@cubicsui` package of a file by walking up to the nearest package.json */
function findScopeOwningPackage(
  filePath: string,
  context: Context,
): { pkg: string; root: string } | null {
  const root = findUp(filePath, "package.json");
  if (!root) return null;
  const { name } = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  ) as { name?: string };
  const scope = `${context.pkgScope}/`;
  // Not a @cubicsui package (e.g. react, typescript), no docs page exists for it
  if (!name?.startsWith(scope)) return null;
  // "@cubicsui/types" -> "types"
  return { pkg: name.slice(scope.length), root };
}

export function buildUrl(
  absFilePath: string,
  symbolName: string,
  context: Context,
): string {
  const { pkgDetails, docBasePath, pkg: currentPkg } = context;
  const owner = findScopeOwningPackage(absFilePath, context);

  // Relative to the owning package's src (or dist, for resolved .d.ts files)
  const rel = owner
    ? path.relative(owner.root, absFilePath).replace(/^(src|dist)[\\/]/, "")
    : path.relative(pkgDetails.pkgSrcPath, absFilePath);

  const withoutExt = rel
    .replace(/\.d\.[cm]?ts$/, "")
    .replace(/\.[cm]?[jt]sx?$/, "")
    .replace(/\.types$/, "");
  const parts = withoutExt.split(path.sep);
  // Drop the last segment if it matches the parent folder (e.g. Ripple/Ripple → Ripple)
  if (
    parts.length >= 2 &&
    parts[parts.length - 1] === parts[parts.length - 2]
  ) {
    parts.pop();
  }
  const urlPath = parts
    .filter(Boolean)
    .map((p) => toCamelCase(p))
    .join("/");

  // Leading slash makes the link absolute to the site root instead of relative to the current page
  return `/${docBasePath}/${owner?.pkg ?? currentPkg}/${urlPath}#${symbolName.toLowerCase()}`;
}

/**
 * Resolves a symbol name to its source file path using the TS checker,
 * then maps it to a docs webapp URL.
 */
export function resolveSymbolToDocsUrl(
  symbolName: string,
  context: Context,
): string | null {
  const { tsProject } = context;
  const program = tsProject.getProgram().compilerObject;
  const checker = program.getTypeChecker();
  for (const sourceFile of program.getSourceFiles()) {
    // Skip TS lib files but NOT workspace packages resolved through node_modules
    if (
      sourceFile.fileName.includes("/node_modules/typescript/") ||
      sourceFile.fileName.includes("\\node_modules\\typescript\\")
    )
      continue;

    // Try module symbol path first (works when file is a proper ES module)
    const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
    if (moduleSymbol) {
      const exports = checker.getExportsOfModule(moduleSymbol);
      const match = exports.find((e) => e.getName() === symbolName);
      if (match) {
        const resolved =
          match.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(match)
            : match;
        const decl = resolved.getDeclarations()?.[0];
        if (decl) {
          return buildUrl(decl.getSourceFile().fileName, symbolName, context);
        }
      }
      continue; // had a module symbol but no matching export, skip to next file
    }

    // Fallback: walk top-level declarations directly
    for (const statement of sourceFile.statements) {
      if (
        (ts.isInterfaceDeclaration(statement) ||
          ts.isTypeAliasDeclaration(statement)) &&
        statement.name.text === symbolName &&
        isExported(statement)
      ) {
        return buildUrl(sourceFile.fileName, symbolName, context);
      }
    }
  }

  return null;
}

/** Splits `{@link}` text the way JSDoc does: first `|` wins, else first whitespace */
export function splitLinkText(text: string): { target: string; label: string } {
  const trimmed = text.trim();
  let splitIndex = trimmed.indexOf("|");
  if (splitIndex === -1) splitIndex = trimmed.search(/\s/);
  if (splitIndex === -1) return { target: trimmed, label: trimmed };

  const target = trimmed.slice(0, splitIndex).trim();
  // Normalize newlines in the label to a single space
  const label = trimmed
    .slice(splitIndex + 1)
    .replace(/\s+/g, " ")
    .trim();
  return { target, label: label || target };
}
