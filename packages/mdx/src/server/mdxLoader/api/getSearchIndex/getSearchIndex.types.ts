/** One block (paragraph, list, table) of an MDX body, grouped under its nearest heading */
export type SearchChunk = {
  /** Plain text of the nearest preceding heading, empty before the first heading */
  heading: string;
  /** Slug of the heading, matches rehype-slug, empty before the first heading */
  id: string;
  /** The plain text of the block with MDX syntax stripped, empty for heading-only chunks */
  content: string;
  /** Encoded value for `#:~:text=`, empty for heading-only chunks */
  fragment: string;
};

/** Indexed document: a chunk plus its page context (and optional vector) */
export type SearchDoc = Omit<SearchChunk, "id" | "fragment"> & {
  /** Frontmatter title of the page, falls back to the slug */
  title: string;
  /** Page URL, with the `#id` anchor and `:~:text=` fragment when the chunk has them */
  url: string;
  /** Vector of `title > heading\ncontent`, present only when `embed` is provided */
  embedding?: number[];
};
