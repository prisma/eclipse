// @ts-check
import { module } from "@prisma/composer";
import docsService from "./apps/docs/service.mjs";

export default module("docs", ({ provision }) => {
  provision(docsService);
});
