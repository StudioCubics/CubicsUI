import path from "node:path";
import watcher from "@parcel/watcher";
import { glob } from "glob";
import type { Context } from "./types.js";
import { createContext } from "./utils/createContext.js";
import { routeMDXFile } from "./utils/routeMDXFile.js";

const PKGS = [
  "components",
  "hooks",
  "icons",
  "mdx",
  "types",
  "utils",
  "utils-node",
  "colors",
] as const;

// Maps <Component>/examples/<name>/App.tsx -> the .mdx files sitting next to the examples folder
async function getMDXForExample(filePath: string): Promise<string[]> {
  if (path.basename(filePath) !== "App.tsx") return [];
  const parts = filePath.split(path.sep);
  const idx = parts.lastIndexOf("examples");
  if (idx === -1) return [];
  const componentDir = parts.slice(0, idx).join(path.sep);
  return glob("**/*.mdx", {
    cwd: componentDir,
    absolute: true,
  });
}

async function syncPackage(context: Context) {
  const { pkgDetails, docBaseUrl } = context;
  console.log(`\nSyncing the following docs -> ${docBaseUrl}\n`);

  const mdxFiles = await glob("**/*.mdx", {
    cwd: pkgDetails.pkgSrcPath,
    absolute: true,
  });

  for (const mdxPath of mdxFiles) {
    routeMDXFile("update", mdxPath, context);
  }
}

async function startWatcher(contexts: Map<string, Context>) {
  const subscriptions: watcher.AsyncSubscription[] = [];

  for (const [pkg, context] of contexts) {
    const srcPath = context.pkgDetails.pkgSrcPath;
    const { tsProject } = context;

    const sub = await watcher.subscribe(
      srcPath,
      async (err, events) => {
        if (err) {
          console.error(`[${pkg}] Watcher error:`, err);
          return;
        }

        try {
          // If a .ts/.tsx file changed, refresh only that file in the existing Project so autoTypeTable stays accurate
          for (const event of events) {
            if (!event.path.endsWith(".ts") && !event.path.endsWith(".tsx")) {
              continue;
            }

            if (event.type === "delete") {
              tsProject.getSourceFile(event.path)?.forget();
            } else {
              const sf = tsProject.getSourceFile(event.path);
              if (sf) {
                sf.refreshFromFileSystemSync(); // re-read only the changed file
              } else {
                tsProject.addSourceFileAtPath(event.path); // new file
              }
            }
          }

          // Collect .mdx files to process: changed ones, plus ones owning a changed example App.tsx
          const mdxToProcess = new Map<string, watcher.EventType>();
          for (const event of events) {
            if (event.path.endsWith(".mdx")) {
              mdxToProcess.set(event.path, event.type);
              continue;
            }
            const mdxPaths = await getMDXForExample(event.path);
            for (const mdxPath of mdxPaths) {
              // A direct mdx event wins; example changes (even deletes) just re-sync the doc
              if (!mdxToProcess.has(mdxPath))
                mdxToProcess.set(mdxPath, "update");
            }
          }

          for (const [mdxPath, type] of mdxToProcess) {
            console.log(
              `[${pkg}] ${type.toUpperCase()} -> ${path.basename(mdxPath)}`,
            );
            routeMDXFile(type, mdxPath, context);
          }
        } catch (e) {
          console.error(`[${pkg}] Failed processing events:`, e);
        }
      },
      {
        ignore: ["**/node_modules/**", "**/.git/**", "**/dist/**"],
      },
    );

    subscriptions.push(sub);
    console.log(`Watching ${pkg} (${srcPath})`);
  }

  // Graceful shutdown on Ctrl+C
  const cleanup = async () => {
    console.log("\nStopping watchers...");
    await Promise.all(subscriptions.map((s) => s.unsubscribe()));
    process.exit(0);
  };

  process.on("SIGINT", cleanup);
  process.on("SIGTERM", cleanup);
}

async function main() {
  const isWatchMode = process.argv.includes("--watch");
  const contexts = new Map<string, Context>();

  // 1. Build initial TS contexts & run full sync
  for (const pkg of PKGS) {
    const context = createContext(pkg);
    contexts.set(pkg, context);
    await syncPackage(context);
  }

  // 2. If --watch is passed, keep process alive and listen for changes
  if (isWatchMode) {
    console.log("\nInitial sync complete. Starting file watcher...\n");
    await startWatcher(contexts);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
