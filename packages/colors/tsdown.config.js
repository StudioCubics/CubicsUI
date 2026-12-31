import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/converters/index.ts", "src/format/index.ts"],
  format: ["esm", "cjs"],
  clean: false,
  sourcemap: true,
  dts: true,
  unbundle: true,
  neverBundle: [
    "react/jsx-runtime",
    "react",
    "react-dom",
    "@types/react",
    "@types/react-dom",
    /^@cubicsui\//,
  ],
});
