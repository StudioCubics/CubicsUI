import path from "node:path";
import { Project } from "ts-morph";
import { defaultTsCompilerConfig, repoRoot } from "../constants/global.js";
import type { Context } from "../types.js";
import { getPackageDetails } from "./getPackageDetails.js";

export function createContext(pkg: string): Context {
  const pkgScope = "@cubicsui";
  const pkgDir = path.resolve(repoRoot, "packages");
  const pkgDetails = getPackageDetails(pkg, pkgDir);
  const docBasePath = "docs";
  const docBaseUrl = path.resolve(
    repoRoot,
    `apps/docs/content/${docBasePath}/${pkg}`,
  );

  const tsProject = new Project({
    tsConfigFilePath: pkgDetails.tsConfigPath,
    compilerOptions: defaultTsCompilerConfig,
  });
  return {
    pkgScope,
    pkg,
    pkgDir,
    pkgDetails,
    docBasePath,
    docBaseUrl,
    tsProject,
  };
}
