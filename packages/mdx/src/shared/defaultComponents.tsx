import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Table,
  TableCell,
} from "@cubicsui/components";
import { cn } from "@cubicsui/utils";
import type { MDXComponents } from "next-mdx-remote-client";
import { Callout, CodeBlock, Sandcube, SandcubeFile } from "../client";

export const defaultComponents: MDXComponents = {
  pre: CodeBlock,
  td: (props) => <TableCell {...props} />,
  th: (props) => <TableCell as="th" {...props} />,
  table: (props) => (
    <Table className={cn(props.className, "breakout")} {...props} />
  ),
  Sandcube,
  SandcubeFile,
  Callout,
  CodeBlock,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
};
