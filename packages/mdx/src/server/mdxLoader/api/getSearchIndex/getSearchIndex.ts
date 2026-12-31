import { insertMultiple, type RawData, save } from "@orama/orama";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { createSearch } from "../../../../shared/search/search";
import type { MDXFrontmatter, MDXLoaderContext } from "../../mdxLoader.types";
import type { SearchDoc } from "./getSearchIndex.types";
import { chunkBody } from "./getSearchIndex.utils";

export function createGetSearchIndex(ctx: MDXLoaderContext) {
  const { pageSlugs, readSource, basePath, embed } = ctx;
  let cached: Promise<RawData> | undefined; // build once per process

  async function build() {
    const docs: SearchDoc[] = [];

    for (const slug of pageSlugs) {
      let source: string;
      try {
        source = await readSource(`${slug}/page.mdx`);
      } catch {
        continue;
      }
      const { frontmatter, strippedSource } =
        getFrontmatter<Partial<MDXFrontmatter>>(source);
      const title = frontmatter.title ?? slug;
      const page = `${basePath}/${slug}`;
      const chunkedBody = await chunkBody(strippedSource);
      for (const c of chunkedBody) {
        const anchor = c.id ? `#${c.id}` : "";
        docs.push({
          title,
          heading: c.heading,
          content:
            c.content.length > 300
              ? `${c.content.slice(0, 300)}...`
              : c.content,
          // `#heading:~:text=...` falls back to the heading anchor if the text isn't found
          url: c.fragment
            ? `${page}${anchor || "#"}:~:text=${c.fragment}`
            : `${page}${anchor}`,
        });
      }
    }

    if (embed) {
      const BATCH = 32;
      for (let i = 0; i < docs.length; i += BATCH) {
        const batch = docs.slice(i, i + BATCH);
        const vectors = await embed(
          batch.map((d) => `${d.title} > ${d.heading}\n${d.content}`),
        );
        batch.forEach((d, j) => {
          // 4 decimals keeps ranking intact, shrinks JSON a lot
          d.embedding = vectors[j].map((v) => Math.round(v * 1e4) / 1e4);
        });
      }
    }

    const db = createSearch(!!embed);
    await insertMultiple(db, docs);
    const raw = save(db);
    if (embed) {
      // vector search uses vectorIndexes, the stored copy is dead weight (and ends up in every hit)
      const stored = (
        raw.docs as { docs: Record<string, { embedding?: number[] }> }
      ).docs;
      for (const d of Object.values(stored)) delete d.embedding;
    }
    return raw;
  }

  return function getSearchIndex(): Promise<RawData> {
    cached = cached ?? build();
    return cached;
  };
}
