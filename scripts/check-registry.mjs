#!/usr/bin/env node
import { execSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const PKG_DIR = join(ROOT, "packages/eclipse");
const COMPONENTS_DIR = join(PKG_DIR, "src/components/ui");
const REGISTRY_JSON = join(PKG_DIR, "registry.json");
const COMMITTED_OUTPUT = join(ROOT, "apps/docs/public/r");

const errors = [];
const fail = (msg) => errors.push(msg);
const readJson = (path) => JSON.parse(readFileSync(path, "utf-8"));
const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const sourceRegistry = JSON.parse(readFileSync(REGISTRY_JSON, "utf-8"));
const registeredFiles = new Set();
for (const item of sourceRegistry.items ?? []) {
  for (const file of item.files ?? []) {
    registeredFiles.add(file.path);
  }
}

const componentFiles = existsSync(COMPONENTS_DIR)
  ? readdirSync(COMPONENTS_DIR).filter((f) => f.endsWith(".tsx"))
  : [];
for (const file of componentFiles) {
  const expectedPath = `src/components/ui/${file}`;
  if (!registeredFiles.has(expectedPath)) {
    fail(
      `Component '${expectedPath}' is not registered in packages/eclipse/registry.json. Add it via the eclipse-registry skill.`
    );
  }
}

for (const item of sourceRegistry.items ?? []) {
  for (const dep of item.registryDependencies ?? []) {
    if (!dep.startsWith("@eclipse/")) {
      fail(
        `Registry item '${item.name}' depends on '${dep}'. Use '@eclipse/${dep}': the shadcn CLI resolves bare names against shadcn's own registry.`
      );
    }
  }
  for (const file of item.files ?? []) {
    const fullPath = join(PKG_DIR, file.path);
    if (!existsSync(fullPath)) {
      fail(
        `Registry item '${item.name}' references missing file '${file.path}'.`
      );
    }
  }
}

const tmpOutput = mkdtempSync(join(tmpdir(), "eclipse-registry-"));
try {
  execSync(`pnpm dlx shadcn@latest build --output ${tmpOutput}`, {
    cwd: PKG_DIR,
    stdio: ["ignore", "ignore", "pipe"],
  });
} catch (error) {
  fail(`Failed to run shadcn build: ${error.message ?? error}`);
}

if (existsSync(tmpOutput)) {
  const generated = new Set(readdirSync(tmpOutput));
  const committed = existsSync(COMMITTED_OUTPUT)
    ? new Set(readdirSync(COMMITTED_OUTPUT))
    : new Set();

  for (const filename of generated) {
    const committedPath = join(COMMITTED_OUTPUT, filename);
    if (!existsSync(committedPath)) {
      fail(
        `Generated '${filename}' is missing from apps/docs/public/r/. Run 'pnpm --filter eclipse build:registry' and commit.`
      );
      continue;
    }
    if (
      !deepEqual(readJson(join(tmpOutput, filename)), readJson(committedPath))
    ) {
      fail(
        `'apps/docs/public/r/${filename}' content is out of date. Run 'pnpm --filter eclipse build:registry' and commit.`
      );
    }
  }

  for (const filename of committed) {
    if (!generated.has(filename)) {
      fail(
        `'apps/docs/public/r/${filename}' is no longer produced by the registry build and should be removed.`
      );
    }
  }
}

if (errors.length > 0) {
  console.error("Registry checks failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("Registry checks passed.");
