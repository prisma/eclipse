// @ts-check
import { compute } from "@prisma/composer-prisma-cloud";
import nextjs from "@prisma/composer/nextjs";

export default compute({
  build: nextjs({ appDir: ".", module: import.meta.url }),
  deps: {},
  name: "docs",
});
