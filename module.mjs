// @ts-check
import { module } from "@prisma/composer";

import docsService from "./apps/docs/service.mjs";

export default module("eclipse", ({ provision }) => {
  provision(docsService);
});
