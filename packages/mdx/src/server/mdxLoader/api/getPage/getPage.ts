import type { DefaultHref } from "@cubicsui/types";
import { type EvaluateOptions, evaluate } from "next-mdx-remote-client/rsc";
import { defaultComponents } from "../../../../shared/defaultComponents";
import remarkNoScripts from "../../../plugins/remarkNoScripts/remarkNoScripts";
import type {
  MDXFrontmatter,
  MDXLoaderContext,
  MDXLoaderGetPageReturn,
  MDXScope,
} from "../../mdxLoader.types";
import {
  defaultRehypePlugins,
  defaultRemarkPlugins,
} from "../../mdxLoader.utils";
import { getBreadcrumbs } from "./getPage.utils";

export function createGetPage(ctx: MDXLoaderContext) {
  const {
    components,
    readSource,
    basePath,
    remarkPlugins = [],
    rehypePlugins = [],
    unsafeAllowScripts,
  } = ctx;

  const pageSlugs = new Set(ctx.pageSlugs);

  return async function getPage<H extends DefaultHref = DefaultHref>(
    param: string | string[] | undefined,
    options: EvaluateOptions<MDXScope<H>> = {},
  ): MDXLoaderGetPageReturn<H> {
    const slug = typeof param === "string" ? param : param?.join("/");
    if (!slug || !pageSlugs.has(slug)) return;
    let source: string;
    try {
      source = await readSource(`${slug}/page.mdx`);
    } catch {
      return;
    }
    const opts: EvaluateOptions<MDXScope<H>> = {
      ...options,
      mdxOptions: {
        ...options?.mdxOptions,
        remarkPlugins: [
          ...defaultRemarkPlugins,
          ...remarkPlugins,
          ...(options.mdxOptions?.remarkPlugins ?? []),
          ...(unsafeAllowScripts ? [] : [remarkNoScripts]),
        ],
        rehypePlugins: [
          ...defaultRehypePlugins,
          ...rehypePlugins,
          ...(options.mdxOptions?.rehypePlugins ?? []),
        ],
      },
      parseFrontmatter: options.parseFrontmatter ?? true,
      vfileDataIntoScope: "toc",
    };
    const evaluatedPage = await evaluate<MDXFrontmatter, MDXScope<H>>({
      source,
      options: opts,
      components: { ...defaultComponents, ...components },
    });

    // Built after evaluation so the current crumb uses the evaluated frontmatter title
    const breadcrumbs = await getBreadcrumbs<H>(
      slug,
      pageSlugs,
      readSource,
      basePath,
      evaluatedPage.frontmatter?.title,
    );

    return {
      ...evaluatedPage,
      scope: { ...evaluatedPage.scope, breadcrumbs },
    };
  };
}
