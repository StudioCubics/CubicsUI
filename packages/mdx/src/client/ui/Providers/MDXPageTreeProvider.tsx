"use client";

import type { ListItemProps } from "@cubicsui/components";
import type { DefaultHref } from "@cubicsui/types";
import { createContext, type ReactElement, useContext } from "react";
import type { MDXPageTreeProviderProps } from "../../../server/mdxLoader/mdxLoader.types";

const MDXPageTreeContext = createContext<ListItemProps[] | null>(null);

export function MDXPageTreeProvider<H extends DefaultHref>({
  tree,
  children,
}: MDXPageTreeProviderProps<H>): ReactElement {
  return (
    <MDXPageTreeContext.Provider value={tree}>
      {children}
    </MDXPageTreeContext.Provider>
  );
}

export function useMDXPageTree<H extends DefaultHref>() {
  const ctx = useContext(MDXPageTreeContext);
  if (!ctx) throw new Error("usePageTree must be used within PageTreeProvider");
  return ctx as ListItemProps<H>[];
}
