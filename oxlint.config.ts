import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";
import remix from "ultracite/oxlint/remix";

export default defineConfig({
  extends: [core, react, next, remix],
  overrides: [
    {
      files: ["packages/eclipse/src/**/*.{ts,tsx}"],
      rules: {
        "func-style": "off",
      },
    },
  ],
});
