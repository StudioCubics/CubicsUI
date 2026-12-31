import { create } from "@orama/orama";
import type { SearchDB } from "./search.types";

export const EMBEDDING_DIMS: number = 384;

export const searchSchemaFullText = {
  title: "string",
  heading: "string",
  content: "string",
} as const;

export const searchSchema: typeof searchSchemaFullText & {
  readonly embedding: `vector[${typeof EMBEDDING_DIMS}]`;
} = {
  ...searchSchemaFullText,
  embedding: `vector[${EMBEDDING_DIMS}]`,
};

export function createSearch(hasVectors?: boolean): SearchDB {
  const createOptions = {
    schema: hasVectors ? searchSchema : searchSchemaFullText,
    sort: { enabled: false },
  };
  return create(createOptions);
}
