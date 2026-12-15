import { execFile } from "node:child_process";
import { once } from "node:events";
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const registry = join(import.meta.dirname, "../apps/docs/public/r");
const { items } = JSON.parse(
  await readFile(join(registry, "registry.json"), "utf-8")
);

// Serve only the built items. The CLI must resolve their @eclipse dependencies
// and rewrite paths without access to the monorepo's workspace packages.
const files = new Map();
for (const name of ["registry", ...items.map((item) => item.name)]) {
  files.set(`/r/${name}.json`, await readFile(join(registry, `${name}.json`)));
}
const server = createServer((request, response) => {
  const file = files.get(request.url);
  response.writeHead(file ? 200 : 404, { "Content-Type": "application/json" });
  response.end(file);
});

const cwd = await mkdtemp(join(tmpdir(), "eclipse-consumer-"));
const writeJson = (name, data) =>
  writeFile(join(cwd, name), JSON.stringify(data));

try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await mkdir(join(cwd, "src"));
  await writeFile(join(cwd, "src/globals.css"), '@import "tailwindcss";\n');
  await writeFile(join(cwd, "pnpm-lock.yaml"), "");
  await writeJson("package.json", {
    dependencies: { react: "19", "react-dom": "19", tailwindcss: "4" },
    devDependencies: {
      "@types/react": "19",
      "@types/react-dom": "19",
      typescript: "7.0.2",
    },
    name: "eclipse-consumer",
    private: true,
  });
  await writeJson("tsconfig.json", {
    compilerOptions: {
      jsx: "react-jsx",
      module: "ESNext",
      moduleResolution: "Bundler",
      noEmit: true,
      noImplicitReturns: true,
      noPropertyAccessFromIndexSignature: true,
      noUncheckedIndexedAccess: true,
      paths: { "@/*": ["./*"] },
      skipLibCheck: true,
      strict: true,
      target: "ES2022",
    },
    include: ["src"],
  });
  await writeJson("components.json", {
    aliases: {
      components: "@/src/eclipse/components",
      hooks: "@/src/hooks",
      lib: "@/src/eclipse/lib",
      ui: "@/src/eclipse/components/ui",
      utils: "@/src/eclipse/lib/utils",
    },
    registries: { "@eclipse": `http://127.0.0.1:${port}/r/{name}.json` },
    rsc: false,
    style: "new-york",
    tailwind: {
      baseColor: "neutral",
      config: "",
      css: "src/globals.css",
      cssVariables: true,
    },
    tsx: true,
  });

  const components = items.filter((item) => item.type === "registry:ui");
  await run(
    "pnpm",
    [
      "dlx",
      "shadcn@latest",
      "add",
      "--yes",
      ...components.map((item) => `@eclipse/${item.name}`),
    ],
    { cwd }
  );
  for (const item of items) {
    for (const file of item.files) {
      const path = file.target
        ? join("src", file.target)
        : file.path.replace(/^src\//, "src/eclipse/");
      await access(join(cwd, path));
    }
  }
  await run("pnpm", ["exec", "tsc", "--noEmit"], { cwd });
} catch (error) {
  if (error.stdout) {
    process.stderr.write(error.stdout);
  }
  if (error.stderr) {
    process.stderr.write(error.stderr);
  }
  throw error;
} finally {
  if (server.listening) {
    server.close();
  }
  await rm(cwd, { force: true, recursive: true });
}
