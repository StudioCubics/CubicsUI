import { cn } from "@cubicsui/utils";
import type { ComponentProps, ReactElement } from "react";
import styles from "./MonacoEditor.module.css";

export function MonacoEditorFallback(
  props: ComponentProps<"pre">,
): ReactElement {
  const { children, className, ...rest } = props;
  return (
    <pre {...rest} className={cn(className, styles.fallback)}>
      {children}
    </pre>
  );
}
