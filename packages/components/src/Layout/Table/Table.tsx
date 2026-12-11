import { cn } from "@cubicsui/utils";
import type { ComponentProps, ReactElement } from "react";
import styles from "./Table.module.css";
export function Table(props: ComponentProps<"table">): ReactElement {
  const { className, ...rest } = props;
  return <table {...rest} className={cn(className, styles.root)} />;
}
