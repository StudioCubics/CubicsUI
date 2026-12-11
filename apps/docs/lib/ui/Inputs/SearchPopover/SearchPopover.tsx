"use client";

import {
  Kbd,
  SearchCenter,
  TextInput,
  useSidebarLayout,
} from "@cubicsui/components";
import { useMounted } from "@cubicsui/hooks";
import { SearchIcon } from "@cubicsui/icons";
import { useSearch } from "@cubicsui/mdx/client";
import Link from "next/link";
import { useState } from "react";
import {
  embedQuery,
  isModelReady,
  type ModelStatus,
  warmupModel,
} from "@/lib/utils/embedQuery";

export function SearchPopover() {
  const { sidebarOpen } = useSidebarLayout();
  const { query, preload, results, loading } = useSearch({
    indexUrl: "/api/search",
    embedQuery,
  });
  const { mounted } = useMounted();
  const [modelStatus, setModelStatus] = useState<ModelStatus>(
    isModelReady() ? "ready" : "idle",
  );
  // console.log(JSON.stringify({ ...status, model: modelStatus }))

  // Starts both downloads, both are idempotent so calling it repeatedly is safe
  function warmup() {
    preload().catch(() => console.error("Error preloading index!"));
    if (modelStatus === "ready" || modelStatus === "loading") return;
    setModelStatus("loading");
    warmupModel()
      .then(() => setModelStatus("ready"))
      .catch(() => {
        console.error("Error warmingup model!");
        setModelStatus("error");
      });
  }
  return (
    <SearchCenter
      expandableHits
      placeholder="Search documentation"
      shortcutKey={[
        ["Control", "k"],
        ["Meta", "k"],
      ]}
      slotProps={{ trigger: { onPointerEnter: warmup, onClick: warmup } }}
      trigger={
        mounted &&
        (sidebarOpen ? (
          <TextInput
            size="sm"
            fullWidth
            placeholder="Search documentation"
            startAdornment={<SearchIcon />}
            endAdornment={
              <Kbd
                size="sm"
                fitContent
                realistic
                grouped
                keys={["Control", "k"]}
              />
            }
          />
        ) : (
          <SearchIcon />
        ))
      }
      hits={results?.hits ?? []}
      renderHit={(hit) => {
        return {
          id: hit.id,
          title: hit.document.title,
          subtitle: hit.document.heading,
          href: hit.document.url,
          desc: hit.document.content && <pre>{hit.document.content}</pre>,
        };
      }}
      LinkComponent={Link}
      onChange={(e) => query(e.target.value)}
      loading={loading || modelStatus === "loading"}
    />
  );
}
