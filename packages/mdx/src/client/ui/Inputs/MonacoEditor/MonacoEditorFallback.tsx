import { cn } from "@cubicsui/utils";
import type { ComponentProps, ReactElement } from "react";
import styles from "./MonacoEditor.module.css";

export interface MonacoEditorFallbackProps extends ComponentProps<"pre"> {
  children?: string;
}

export function MonacoEditorFallback(
  props: MonacoEditorFallbackProps,
): ReactElement {
  const { children, className, ...rest } = props;
  const isSingleLine = !children?.includes("\n");

  return (
    <pre
      {...rest}
      className={cn(
        className,
        styles.fallback,
        isSingleLine && styles.singleLine,
      )}
    >
      {children}
    </pre>
  );
}
