import { CopyButton } from "@cubicsui/components";
import { cn } from "@cubicsui/utils";
import type { ReactElement, ReactNode } from "react";
import styles from "./CodeBlock.module.css";

type CodeBlockFrameProps = {
  icon?: ReactNode;
  title?: string;
  code: string;
  children: ReactNode;
};

export function CodeBlockFrame(props: CodeBlockFrameProps): ReactElement {
  const { icon, title, code, children } = props;
  return (
    <div className={cn(styles.root, "breakout", "codeblock")}>
      {/* Header div */}
      {(icon || title) && (
        <div className={cn(styles.header)}>
          {icon && <span className={cn(styles.icon)}>{icon}</span>}
          {title}
        </div>
      )}
      {/* Main div */}
      <div className={cn(styles.main)}>
        {/* Overlay div */}
        <div className={cn(styles.overlay)}>
          <div className={cn(styles.overlayActions)}>
            <CopyButton
              textToCopy={code}
              size="xs"
              variant="outlined"
              title={title}
            />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
