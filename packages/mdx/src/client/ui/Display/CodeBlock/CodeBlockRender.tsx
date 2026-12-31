import type { ReactElement } from "react";
import { MonacoEditor } from "../../Inputs/MonacoEditor/MonacoEditor";
import { MonacoEditorFallback } from "../../Inputs/MonacoEditor/MonacoEditorFallback";
import styles from "./CodeBlock.module.css";
import type { CodeBlockRenderProps } from "./CodeBlock.types";
import { getCodeHeight, monacoCodeblockOptions } from "./CodeBlock.utils";
import { CodeBlockFrame } from "./CodeBlockFrame";

export function CodeBlockRender(props: CodeBlockRenderProps): ReactElement {
  const { id, code, title, iconNode, disableLineNumbers } = props;
  const isSingleLine = !code.includes("\n");

  return (
    <CodeBlockFrame icon={iconNode} title={title} code={code}>
      <MonacoEditor
        id={id}
        defaultValue={code}
        height={getCodeHeight(code)}
        fallback={<MonacoEditorFallback>{code}</MonacoEditorFallback>}
        options={{
          ...monacoCodeblockOptions,
          lineNumbers: disableLineNumbers || isSingleLine ? "off" : "on",
        }}
        slotProps={{ root: { className: styles.editor } }}
      />
    </CodeBlockFrame>
  );
}
