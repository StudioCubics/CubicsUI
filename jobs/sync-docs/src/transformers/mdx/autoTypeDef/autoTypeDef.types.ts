import type { AttributeValue } from "@cubicsui/types";
import type { ts } from "ts-morph";

/** The heading levels `<auto-type-def/>` can render the type heading with */
export type AutoTypeDefHeadingLevels = 1 | 2 | 3 | 4 | 5 | 6;
/** The `h1`..`h6` boolean flags, the last one set wins */
export type AutoTypeDefHeadingFlags = {
  /** Setting a heading level uses that heading element for the heading of the types */
  [K in AutoTypeDefHeadingLevels as `h${K}`]?: boolean;
};

/** The required attrs of `<auto-type-def/>` */
export interface AutoTypeDefAttrsBase {
  /** The path to the file containing the type */
  path: string;
  /** The name of the type */
  name: string;
}

/** All the attrs accepted by `<auto-type-def/>` */
export type AutoTypeDefAttrs = AutoTypeDefAttrsBase &
  AutoTypeDefHeadingFlags &
  Record<string, AttributeValue>;

/** A single resolved prop, rendered as a row of the props table */
export interface AutoTypeDefResolvedPropEntry {
  /** The name of the prop */
  name: string;
  /** The declared type of the prop as text, with generics stripped */
  type: string;
  /** `false` if the prop is optional */
  required: boolean;
  /** The JSDoc description of the prop, `-` if it has none */
  description: string;
  /** The value of the `@default` tag, `-` if it has none */
  default: string;
  /** The value of the `@deprecated` tag, only set if the prop is deprecated */
  deprecated?: string;
}

/** The kind of declaration that was resolved */
export type AutoTypeDefResolvedKind = "interface" | "type" | "function";

/** Everything resolved from a type, used to render its docs */
export interface AutoTypeDefResolvedTypeProps {
  /** The JSDoc description of the type itself, without tags */
  mainDescription: string;
  /** Decides which renderer is used */
  kind: AutoTypeDefResolvedKind;
  /** Source text of the declaration, only set for kind "type" */
  code: string;
  /** Function signature, only set for kind "function" */
  signature: string;
  /** Pre-rendered markdown for each `extends` entry */
  extendsTypes: { rendered: string }[];
  /** The props of the type, only set for kind "interface" */
  result: AutoTypeDefResolvedPropEntry[];
}

/** Target node plus its checker symbol */
export interface AutoTypeDefResolvedTarget {
  /** The checker symbol of the declaration */
  symbol: ts.Symbol;
  /** The exported declaration that was found by name */
  node:
    | ts.InterfaceDeclaration
    | ts.TypeAliasDeclaration
    | ts.FunctionDeclaration
    | ts.VariableDeclaration;
  /** The source file containing the declaration */
  sourceFile: ts.SourceFile;
  /** The type checker of the program the file belongs to */
  checker: ts.TypeChecker;
}
