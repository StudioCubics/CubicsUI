"use client";

import { Tab, Tabs, TabsBar, useTheme } from "@cubicsui/components";
import { cn, mergeEvents } from "@cubicsui/utils";
import { Editor } from "@monaco-editor/react";
import { type ReactElement, useState } from "react";
import styles from "./MonacoEditor.module.css";
import type { MonacoEditorProps } from "./MonacoEditor.types";
import { MonacoEditorFallback } from "./MonacoEditorFallback";
import {
  handleEditorBeforeMount,
  handleEditorOnMount,
} from "./monacoEditorHandlers";

export function MonacoEditor(props: MonacoEditorProps): ReactElement {
  const {
    id,
    height = "100%",
    slotProps = {},
    className,
    tabsMgr,
    disableBorderRadius,
    fallback,
    ...rest
  } = props;
  const [isMonacoLoaded, setIsMonacoLoaded] = useState(false);
  const { resolvedTheme } = useTheme();

  const activeFile = tabsMgr?.activeFile;
  const modelPath =
    id && activeFile ? `${id}-${activeFile}` : id ? id : activeFile;
  const initialCode = rest.defaultValue ?? rest.value;

  return (
    <div
      {...slotProps.root}
      className={cn(slotProps.root?.className, styles.root)}
    >
      <Tabs
        {...slotProps.tabs}
        defaultTab={slotProps.tabs?.defaultTab ?? tabsMgr?.activeFile}
      >
        {tabsMgr?.visibleFiles && tabsMgr.visibleFiles.length > 1 && (
          <TabsBar renderGlider {...slotProps.tabsBar} fullWidth>
            {tabsMgr?.visibleFiles.map((file) => (
              <Tab
                {...slotProps.tab}
                key={file}
                value={file}
                onClick={() => tabsMgr.setActiveFile?.(file)}
              >
                {file.charAt(0) === "/" ? file.slice(1, file.length) : file}
              </Tab>
            ))}
          </TabsBar>
        )}
        {!isMonacoLoaded && (
          <MonacoEditorFallback>{initialCode}</MonacoEditorFallback>
        )}
        <Editor
          theme={resolvedTheme === "dark" ? "cubicsui-dark" : "cubicsui-light"}
          path={modelPath}
          onMount={handleEditorOnMount}
          beforeMount={mergeEvents(handleEditorBeforeMount, () => {
            setIsMonacoLoaded(true);
          })}
          height={height}
          {...rest}
          loading={null}
          wrapperProps={{
            ...rest.wrapperProps,
            ...(!isMonacoLoaded ? { style: { display: "none" } } : {}),
          }}
          className={cn(
            className,
            styles.monacoEditor,
            disableBorderRadius && styles.disableBorderRadius,
          )}
          options={{
            automaticLayout: true,
            fontFamily: "var(--font-code)",
            fontSize: 14,
            fontLigatures: true,
            ...rest.options,
            lineNumbers: "off",
            padding: {
              top: 12,
              ...rest.options?.padding,
            },
            scrollbar: {
              alwaysConsumeMouseWheel: false,
              ...rest.options?.scrollbar,
            },
            minimap: { enabled: false, ...rest.options?.minimap },
          }}
        />
      </Tabs>
    </div>
  );
}
