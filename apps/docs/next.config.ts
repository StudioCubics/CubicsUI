import { mdxConfig } from "@cubicsui/mdx/config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = mdxConfig({
  reactCompiler: true,
  typedRoutes: true,
  serverExternalPackages: ["onnxruntime-node", "@huggingface/transformers"],
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
});

export default nextConfig;
