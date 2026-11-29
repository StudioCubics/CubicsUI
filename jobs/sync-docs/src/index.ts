import path from "node:path";
import watcher from "@parcel/watcher";
import { glob } from "glob";
import type { Context } from "./types.js";
import { createContext } from "./utils/createContext.js";
import { routeMDXFile } from "./utils/routeMDXFile.js";

const PKGS = ["components", "hooks", "icons", "mdx", "types", "utils"] as const;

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

  for (const [pkg, initialContext] of contexts) {
    let currentContext = initialContext;
    const srcPath = currentContext.pkgDetails.pkgSrcPath;

    const sub = await watcher.subscribe(
      srcPath,
      (err, events) => {
        if (err) {
          console.error(`[${pkg}] Watcher error:`, err);
          return;
        }

        // If a .ts/.tsx file changed, refresh the TS TypeChecker so autoTypeTable stays accurate
        const tsChanged = events.some(
          (e) => e.path.endsWith(".ts") || e.path.endsWith(".tsx"),
        );
        if (tsChanged) {
          currentContext = createContext(pkg);
          contexts.set(pkg, currentContext);
        }

        // Process only changed .mdx files
        for (const event of events) {
          if (event.path.endsWith(".mdx")) {
            console.log(
              `[${pkg}] ${event.type.toUpperCase()} -> ${path.basename(event.path)}`,
            );
            routeMDXFile(event.type, event.path, currentContext);
          }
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
