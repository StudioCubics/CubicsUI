import type { AttributeValue } from "@cubicsui/types";
import type { Project } from "ts-morph";

/** A leaf sidebar entry for a single component's doc page */
export interface ComponentMetaItem {
  /** Defaults to "item" when omitted */
  type?: "item";
  /** Display label shown in the sidebar */
  children: string;
  /** Route to the component's doc page */
  href: string;
}

/** A sidebar entry for a category folder, optionally holding nested items */
export interface ComponentMetaCollapsible {
  type: "collapsible";
  /** Unique id for the category, used to find/merge this node across passes */
  id: string;
  /** Display label shown in the sidebar */
  children: string;
  /** Only present when a real _category.mdx page exists for this folder */
  href?: string;
  /** Nested items/collapsibles under this category */
  nodes: ComponentMetaNode[];
}

/** A single node in the sidebar meta tree: either a leaf item or a category */
export type ComponentMetaNode = ComponentMetaItem | ComponentMetaCollapsible;

/**
 * Shared execution context for the documentation sync pipeline.
 *
 * Contains resolved package metadata, TypeScript program state,
 * and output path configuration used across MDX processing steps.
 */
export interface Context {
  /** Scope of the packages being processed (e.g. "@cubicsui") */
  pkgScope: string;
  /** Package name being processed (e.g. "components") */
  pkg: string;

  /** Absolute path to the packages directory root */
  pkgDir: string;

  /** Resolved package metadata (tsconfig paths, doc sources, etc.) */
  pkgDetails: PackageDetails;
  /**
   * Absolute filesystem path where generated MDX files are written.
   * Example: ".../apps/docs/content/{docs/pkg/components}"
   */
  docBaseUrl: string;
  /** Relative path inside the doc that can be used to link Links inside the markdown
   * Example: "/docs"
   */
  docBasePath: string;

  // TODO change this when typescript v7 releases js api
  /**
   * ts-morph Project for the package, created once and refreshed in place by the watcher.
   * Use `tsProject.getProgram()` / `tsProject.getTypeChecker()` at the point of use,
   * since the underlying program is recreated after source file changes.
   *
   */
  tsProject: Project;
}
/** Receives the raw text after the tag name, each tag parses it with its own JSDoc rules */
export type JSDocTagTransformer = (text: string, context: Context) => string;

/** Transforms MDX tag to what you want*/
export type MDXTagTransformer = (
  attrs: Record<string, AttributeValue>,
  mdxPath: string,
  context: Context,
) => string;

/**
 * Resolved metadata for a package inside the monorepo.
 *
 * Includes filesystem paths, package.json metadata, and
 * TypeScript source configuration used for documentation generation.
 */
export interface PackageDetails {
  /** Absolute path to the package root directory */
  src: string;

  /** Package name from package.json */
  name: string;

  /** Raw parsed package.json contents */
  json: Record<string, unknown>;

  /** Package version from package.json */
  version: number;

  /** Absolute path to the source directory (typically /src) */
  pkgSrcPath: string;

  /** Absolute path to the package tsconfig.json */
  tsConfigPath: string;
}
