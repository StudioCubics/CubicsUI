import { encodeTextFragment } from "@cubicsui/utils";
import GithubSlugger from "github-slugger";
import type { Nodes, Parents, Root } from "mdast";
import { serialize } from "next-mdx-remote-client/serialize";
import remarkGfm from "remark-gfm";
import { SKIP, visit } from "unist-util-visit";
import type { SearchChunk } from "./getSearchIndex.types";

// node types whose content isn't prose
const NON_PROSE = new Set([
  "mdxjsEsm", // import/export
  "mdxFlowExpression", // {/* */} and {expr} blocks
  "mdxTextExpression", // inline {expr}
  "code", // fenced code
  "html",
  "yaml",
]);

// containers whose children are blocks, so they need a newline between them
const BLOCK = new Set([
  "list",
  "listItem",
  "blockquote",
  "table",
  "footnoteDefinition",
  "mdxJsxFlowElement",
]);

// concatenate text nodes
const formatText = (node: Nodes): string => {
  // if (node.type === "code") return node.value;
  if (node.type === "break") return "\n";
  if (node.type === "tableRow") {
    // cells separated by " | ", the |---| separator row isn't in the AST so it never appears
    return (node.children as Nodes[]).map(formatText).join(" | ");
  }
  if ("value" in node) return node.value;
  if ("children" in node) {
    return (node.children as Nodes[])
      .map(formatText)
      .join(BLOCK.has(node.type) ? "\n" : "");
  }
  return "";
};
// text fragment must sit inside one element: first cell / first list item / first line
const target = (node: Nodes): string => {
  if (node.type === "table") return formatText(node.children[0].children[0]);
  if (node.type === "list") return formatText(node.children[0]);
  return formatText(node);
};

// Fragments can't span blocks, so only the first non-empty line is targeted.
// Long blocks use the `start,end` range form to keep URLs short.
function toFragment(content: string) {
  const line = content.split("\n").find((l) => l.trim()) ?? "";
  const words = line.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (!words.length) return "";
  if (words.length <= 8) return encodeTextFragment(words.join(" "));
  return `${encodeTextFragment(words.slice(0, 4).join(" "))},${encodeTextFragment(words.slice(-4).join(" "))}`;
}

/** Splits an MDX body into one chunk per heading, ids match rehype-slug */
export async function chunkBody(body: string): Promise<SearchChunk[]> {
  const slugger = new GithubSlugger(); // same slugger rehype-slug uses
  const chunks: SearchChunk[] = [];

  // runs on the parsed MDX tree during compilation
  const collectChunks = () => (tree: Root) => {
    visit(tree, (node, index, parent) => {
      if (!NON_PROSE.has(node.type) || !parent || index === undefined) return;
      (parent as Parents).children.splice(index, 1);
      return [SKIP, index]; // revisit the same index after removal
    });

    let heading = "";
    let id = "";

    for (const node of tree.children) {
      const content = formatText(node).trim();
      if (node.type === "heading") {
        heading = content;
        id = slugger.slug(heading);
        chunks.push({ heading, id, content: "", fragment: "" }); // heading itself is searchable, anchor only
      } else if (content) {
        chunks.push({
          heading,
          id,
          content,
          fragment: toFragment(target(node)),
        });
      }
    }
  };

  const res = await serialize({
    source: body,
    options: { mdxOptions: { remarkPlugins: [remarkGfm, collectChunks] } },
  });

  if ("error" in res)
    console.error(
      "getSearchIndex skipped page due to invalid MDX!\n",
      res.error,
    );

  return chunks; // invalid MDX → page skipped
}
