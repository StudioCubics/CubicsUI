import type { TabProps, TabsBarProps, TabsProps } from "@cubicsui/components";
import type { EditorProps } from "@monaco-editor/react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

export type MonacoEditorProps = {
  name?: string;
  /** Id of the monaco instance */
  id?: string;
  /** Height of the editor */
  height?: CSSProperties["height"];
  /** Removes rounded corner */
  disableBorderRadius?: boolean;
  /** Manage tabs by passing an object */
  tabsMgr?: {
    activeFile?: string;
    visibleFiles?: string[];
    setActiveFile?: (path: string) => void;
  };
  slotProps?: {
    root?: ComponentProps<"div">;
    tabs?: TabsProps;
    tabsBar?: TabsBarProps;
    tab?: TabProps;
  };
  /** Replaces `@monaco-editor/react`s dumb loading prop which injects a problematic div with inline styles
   * ```html
   * <section> <!--wrapper can be accessed with wrapperProps-->
   *   <div> <!--but this problematic div cant be styled.-->
   *    {loading}
   *   </div>
   * </section>
   * ```
   */
  fallback?: ReactNode;
} & EditorProps;
