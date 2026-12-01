import { cn } from "@cubicsui/utils";
import type { ComponentProps } from "react";
import styles from "./MonacoEditor.module.css";

export function MonacoEditorFallback(props: ComponentProps<"pre">) {
  const { children, className, ...rest } = props;
  return (
    <pre {...rest} className={cn(className, styles.fallback)}>
      {children}
    </pre>
  );
}
