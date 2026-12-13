import { icons } from "@cubicsui/icons/registry";
import { LANGUAGE_IDENTIFIER_TO_EXTENSION, toCamelCase } from "@cubicsui/utils";
import type { ReactElement } from "react";
import type { CodeBlockProps } from "./CodeBlock.types";
import { getCodePayload, hashCode } from "./CodeBlock.utils";
import { CodeBlockPkgManager } from "./CodeBlockPkgManager";
import { CodeBlockRender } from "./CodeBlockRender";

export function CodeBlock(props: CodeBlockProps): ReactElement {
  const { id: _id, title, children, icon, disableLineNumbers } = props;

  // TODO make icons dynamic so external icon libraries can also be used
  const Icon = icon ? icons[icon as keyof typeof icons] : undefined;
  const iconNode = Icon ? <Icon /> : undefined;

  const { code, lang } = getCodePayload(children);
  const extension = lang ? (LANGUAGE_IDENTIFIER_TO_EXTENSION[lang] ?? "") : "";
  const base = title ? toCamelCase(title) : "unknown";
  const id = _id ?? `${base}-${hashCode(code)}${extension}`;

  // ```npm fences are expanded into pnpm / yarn / bun / deno tabs
  if (lang === "npm") {
    return (
      <CodeBlockPkgManager id={id} icon={iconNode} title={title} code={code} />
    );
  }

  return (
    <CodeBlockRender
      id={id}
      code={code}
      title={title}
      iconNode={iconNode}
      disableLineNumbers={disableLineNumbers}
    />
  );
}
