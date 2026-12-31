"use client";

import {
  PACKAGE_MANAGERS,
  type PackageManager,
  toPkgManagerCommands,
} from "@cubicsui/utils";
import { type ReactElement, type ReactNode, useMemo, useState } from "react";
import { MonacoEditor } from "../../Inputs/MonacoEditor/MonacoEditor";
import { MonacoEditorFallback } from "../../Inputs/MonacoEditor/MonacoEditorFallback";
import { getCodeHeight, monacoCodeblockOptions } from "./CodeBlock.utils";
import { CodeBlockFrame } from "./CodeBlockFrame";

type PkgManagerCodeBlockProps = {
  id: string;
  icon?: ReactNode;
  title?: string;
  /** Raw npm snippet, e.g. `npm i -D @cubicsui/components` */
  code: string;
};

/** Renders an `npm` snippet as Monaco tabs: npm / pnpm / yarn / bun / deno */
export function CodeBlockPkgManager(
  props: PkgManagerCodeBlockProps,
): ReactElement {
  const { id, icon, title, code } = props;
  const [active, setActive] = useState<PackageManager>("npm");
  const commands = useMemo(() => toPkgManagerCommands(code), [code]);
  const activeCode = commands[active];

  return (
    <CodeBlockFrame icon={icon} title={title} code={activeCode}>
      <MonacoEditor
        id={id}
        language="shell"
        defaultValue={activeCode}
        height={getCodeHeight(activeCode)}
        fallback={<MonacoEditorFallback>{activeCode}</MonacoEditorFallback>}
        tabsMgr={{
          activeFile: active,
          visibleFiles: [...PACKAGE_MANAGERS],
          setActiveFile: (file: string) => setActive(file as PackageManager),
        }}
        options={{
          ...monacoCodeblockOptions,
          lineNumbers: "off",
        }}
      />
    </CodeBlockFrame>
  );
}
