#!/usr/bin/env node
// DESIGN.md repeats the color and radius values in eclipse.css. Fail when they differ.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const css = readFileSync(
  join(ROOT, "packages/eclipse/src/styles/eclipse.css"),
  "utf-8"
);
const design = readFileSync(join(ROOT, "DESIGN.md"), "utf-8");

const capture = (text, pattern) => {
  const match = text.match(pattern);
  assert.ok(match, `No match for ${pattern}`);
  return match[1];
};
const pairs = (text, pattern) =>
  Object.fromEntries(
    [...text.matchAll(pattern)].map(([, name, value]) => [name, value])
  );

const cssVars = (block) => pairs(block, /^ {2}--([\w-]+):\s*([^;]+);/gmu);
const light = cssVars(capture(css, /^\.light \{\n(.*?)^\}/msu));
const dark = { ...light, ...cssVars(capture(css, /^\.dark \{\n(.*?)^\}/msu)) };
const colorNames = [...css.matchAll(/^ {2}--color-([\w-]+): var\(/gmu)].map(
  ([, name]) => name
);
const resolve = (vars, name) => {
  const value = vars[name];
  assert.ok(value, `eclipse.css does not define --${name}`);

  const alias = value.match(/^var\(--([\w-]+)\)$/u);
  return alias ? resolve(vars, alias[1]) : value;
};
const cssColors = (vars) =>
  Object.fromEntries(colorNames.map((name) => [name, resolve(vars, name)]));

const colors = capture(design, /^colors:\n(.*?)^\w/msu);
const shared = pairs(colors, /^ {2}([\w-]+): "(.+)"$/gmu);
const designColors = (theme) => ({
  ...shared,
  ...pairs(
    capture(colors, new RegExp(`^ {2}${theme}:\\n((?: {4}.*\\n)+)`, "mu")),
    /^ {4}([\w-]+): "(.+)"$/gmu
  ),
});

assert.deepEqual(designColors("light"), cssColors(light), "Light colors");
assert.deepEqual(designColors("dark"), cssColors(dark), "Dark colors");

const rounded = pairs(
  capture(design, /^rounded:\n(.*?)^\w/msu),
  /^ {2}([\w-]+): (.+)$/gmu
);
const cssRadii = pairs(css, /^ {2}--radius-([\w-]+): (.+);$/gmu);
// eclipse.css inherits rounded-md from Tailwind.
assert.deepEqual(rounded, { md: "6px", ...cssRadii }, "Radii");

console.log("DESIGN.md matches eclipse.css.");
