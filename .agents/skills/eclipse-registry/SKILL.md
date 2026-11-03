---
name: eclipse-registry
description: Maintains the eclipse shadcn registry. Use after adding or editing a component in packages/eclipse/src/components/ui/, after running `pnpm --filter eclipse shadcn add`, or whenever the registry build at apps/docs/public/r/ is out of sync with packages/eclipse/registry.json. Adds new components to the registry manifest with correct dependencies and rebuilds the registry artifacts.
disable-model-invocation: false
---

# eclipse-registry

Eclipse ships components two ways:

1. **Workspace import** — apps in this monorepo import from `eclipse/components/ui/*` directly.
2. **Shadcn registry** — external projects pull components via `shadcn add <url>/r/<name>.json`. The manifest lives at `packages/eclipse/registry.json` and the built JSON files live at `apps/docs/public/r/`.

This skill keeps the registry in sync after components change.

## When to use

Run this workflow when **any** of these happen:

- A new component file is added to `packages/eclipse/src/components/ui/`
- An existing component file there is edited
- A component's dependencies (npm or other registry items) change
- A `shadcn add` command was just run inside `packages/eclipse`

## Workflow

```
1. [ ] Run base-ui pre-flight (mandatory before authoring/editing)
2. [ ] Identify changed/added components
3. [ ] Update registry.json for each
4. [ ] Rebuild registry artifacts
5. [ ] Verify the build output
```

### 0. Run base-ui pre-flight first

Before touching any component, follow the **base-ui** skill's mandatory pre-flight: list `@base-ui/react/*` imports, fetch the matching `https://base-ui.com/react/components/<primitive>.md` for each, and verify the component matches the upstream API. This skill assumes that step is complete.

### 1. Identify changed/added components

Compare `packages/eclipse/src/components/ui/*.tsx` against the `items[].name` list in `packages/eclipse/registry.json`. Anything in the directory that is not listed is missing from the registry.

### 2. Update registry.json

For each missing or changed component, add or update an entry in `packages/eclipse/registry.json` using this template:

```json
{
  "name": "<component-name>",
  "type": "registry:ui",
  "title": "<Component Title>",
  "description": "<one-line description>",
  "dependencies": ["<npm-package>", "..."],
  "registryDependencies": [
    "@eclipse/base",
    "@eclipse/utils",
    "@eclipse/<other-item>"
  ],
  "files": [
    {
      "path": "src/components/ui/<component-name>.tsx",
      "type": "registry:ui",
      "target": "components/ui/<component-name>.tsx"
    }
  ]
}
```

**Resolving dependencies:**

- **`dependencies`** — read the component's `import` statements. List every npm package it imports from (e.g. `@base-ui/react`, `class-variance-authority`, `lucide-react`). Skip imports from `@/` aliases (those are registry deps, not npm deps).
- **`registryDependencies`** — list any other eclipse registry items the component depends on. Use the `@eclipse/` namespace: bare names resolve to shadcn's own registry. Every item depends on `"@eclipse/base"`. If it imports `@/lib/utils` (the `cn` helper), include `"@eclipse/utils"`. If it composes another Eclipse component, include `"@eclipse/<name>"`.

### 3. Rebuild registry artifacts

```bash
pnpm --filter eclipse build:registry
```

This regenerates `apps/docs/public/r/{registry,utils,<component>}.json`.

### 4. Verify the build output

- Confirm a JSON file exists at `apps/docs/public/r/<component>.json`.
- Open it and check that `files[0].content` contains the inlined source.
- Confirm `registryDependencies` and `dependencies` look correct.

## Examples

### Adding a Dialog component

After running `pnpm --filter eclipse shadcn add dialog`, the file `packages/eclipse/src/components/ui/dialog.tsx` exists but is missing from `registry.json`. Read its imports — likely `@base-ui/react/dialog`, `lucide-react`, `class-variance-authority`, plus `@/lib/utils`. Add this item:

```json
{
  "name": "dialog",
  "type": "registry:ui",
  "title": "Dialog",
  "description": "Modal dialog built on Base UI.",
  "dependencies": [
    "@base-ui/react",
    "lucide-react",
    "class-variance-authority"
  ],
  "registryDependencies": ["@eclipse/base", "@eclipse/utils"],
  "files": [
    {
      "path": "src/components/ui/dialog.tsx",
      "type": "registry:ui",
      "target": "components/ui/dialog.tsx"
    }
  ]
}
```

Then run `pnpm --filter eclipse build:registry`.

### Editing an existing component

If the change only modifies the source code of an already-registered component (no new imports), just rebuild — no `registry.json` edit needed:

```bash
pnpm --filter eclipse build:registry
```

If the edit added a new npm import or new `@/` registry dependency, update the item's `dependencies` or `registryDependencies` array first.

## Notes

- The `utils` registry item is a `registry:lib` for the `cn` helper. Almost every UI component depends on it via `@/lib/utils`.
- Component names in `registry.json` must match the file basename (without extension) — `button.tsx` → `"name": "button"`.
- Never edit files in `apps/docs/public/r/` by hand. They are build output from `shadcn build`.
