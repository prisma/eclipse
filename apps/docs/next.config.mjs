import { join } from "node:path";

import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();
const workspaceRoot = join(import.meta.dirname, "../..");

/** @type {import('next').NextConfig} */
const config = {
  output: "standalone",
  reactStrictMode: true,
  transpilePackages: ["eclipse"],
  turbopack: {
    root: workspaceRoot,
  },
};

export default withMDX(config);
