"use client";

import { SplitPanels } from "@cubicsui/components";
import { cn } from "@cubicsui/utils";
import { type ReactElement, useState } from "react";
import { MonacoEditor } from "../../MonacoEditor/MonacoEditor";
import { MonacoEditorFallback } from "../../MonacoEditor/MonacoEditorFallback";
import type { SandcubeClientProps, SandcubeFiles } from "../Sandcube.types";
import { SandcubeRunner } from "../SandcubeRunner/SandcubeRunner";
import styles from "./SandcubeClient.module.css";

export function SandcubeClient(props: SandcubeClientProps): ReactElement {
  const {
    files: initialFiles,
    title,
    entry = "/App.tsx",
    className,
    ...rest
  } = props;
  const [files, setFiles] = useState<SandcubeFiles>(() =>
    Object.fromEntries(
      initialFiles.map((f) => [
        f.path,
        {
          code: f.code,
          hidden: f.hidden ?? false,
          readOnly: f.readOnly ?? false,
          initialCode: f.code,
        },
      ]),
    ),
  );
  const visibleFiles = Object.keys(files).filter((path) => !files[path].hidden);
  const [activeFile, setActiveFile] = useState(
    visibleFiles.includes(entry) ? entry : visibleFiles[0],
  );

  return (
    <SplitPanels
      minFirstSize={300}
      minSecondSize={300}
      className={cn(className, styles.root, "breakout", "codeblock")}
      {...rest}
    >
      <MonacoEditor
        id={title}
        disableBorderRadius
        defaultValue={files[activeFile]?.code}
        onChange={(value) =>
          setFiles((prev) => ({
            ...prev,
            [activeFile]: { ...prev[activeFile], code: value ?? "" },
          }))
        }
        fallback={
          <MonacoEditorFallback>{files[activeFile].code}</MonacoEditorFallback>
        }
        options={{
          readOnly: files[activeFile]?.readOnly,
          lineNumbersMinChars: 4,
        }}
        tabsMgr={{ activeFile, visibleFiles, setActiveFile }}
      />
      <SandcubeRunner files={files} entry={entry} />
    </SplitPanels>
  );
}
