import { module } from "@prisma/composer";
import { compute } from "@prisma/composer-prisma-cloud";
import nextjs from "@prisma/composer/nextjs";

const docs = compute({
  build: nextjs({ appDir: "./apps/docs", module: import.meta.url }),
  deps: {},
  name: "docs",
});

export default module("eclipse", ({ provision }) => {
  provision(docs);
});
