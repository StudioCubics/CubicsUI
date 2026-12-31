import { mdxSource } from "@/app/docs/source";

export const dynamic = "force-static"; // built once during `next build`
export async function GET() {
  const searchIndex = await mdxSource.getSearchIndex();
  return Response.json(searchIndex);
}
