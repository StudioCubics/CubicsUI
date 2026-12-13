import { extractText } from "@cubicsui/utils";
import type { editor } from "monaco-editor";
import { Children, isValidElement, type ReactNode } from "react";
import type { CodeBlockPayload } from "./CodeBlock.types";

// line height at fontSize 14 is ~19px in monaco's default; used to size the editor to its content
const LINE_HEIGHT = 19;

export function getCodeHeight(code: string) {
  // should return with height + --gap-2 padding block
  return `calc(${code.split("\n").length * LINE_HEIGHT}px + 2 * var(--gap-3))`;
}
/** Monaco shares one model per `path`, so untitled blocks need a unique id */
export function hashCode(code: string): string {
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = (Math.imul(31, hash) + code.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(36);
}
export const monacoCodeblockOptions: editor.IStandaloneEditorConstructionOptions =
  {
    readOnly: true,
    scrollBeyondLastLine: false,
    renderLineHighlight: "none",
    foldingHighlight: false,
    overviewRulerBorder: false,
    scrollbar: { vertical: "hidden" },
    hideCursorInOverviewRuler: true,
  };

/**
 * Accepts the shapes a fenced block or an explicit usage can produce:
 *   1. `<code className="language-ts">…</code>`   ← MDX `pre` override
 *   2. `<code>…</code>`                            ← explicit, no language
 *   3. `"literal text"`                            ← direct string child
 *   4. `{"literal text"}`                          ← JSX expression
 * and returns `{ code, lang }`.
 *
 * Throws only on genuinely invalid input (multiple element children, or a
 * non-`code` element child) — mirrors `Children.only`'s contract.
 */
export function getCodePayload(children: ReactNode): CodeBlockPayload {
  if (typeof children === "string") {
    return { code: children.replace(/\r?\n$/, ""), lang: undefined };
  }
  const element = Children.only(children);
  if (
    !isValidElement<{ className?: string }>(element) ||
    element.type !== "code"
  ) {
    throw new Error(
      "<CodeBlock> expects a single <code> child or a string child.",
    );
  }
  const className = element.props.className ?? "";
  const lang = className.startsWith("language-")
    ? className.slice("language-".length)
    : undefined;
  return { code: extractText(element).replace(/\r?\n$/, ""), lang };
}
