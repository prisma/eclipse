# Eclipse

A design system by Prisma.

Eclipse is built on [Base UI](https://base-ui.com) primitives and uses the [shadcn CLI](https://ui.shadcn.com) and the shadcn registry pattern for distribution. Components are source code you own — not a runtime dependency.

## Install via the shadcn registry

The recommended way to use Eclipse in your project:

```bash
npx shadcn@latest add https://eclipse.prisma.build/r/button.json
```

Components land in your project's `components/ui/` directory and become source you control.

## Stack

- **Primitives**: `@base-ui/react`
- **Preset**: `lyra` (sharp, monospace-friendly — JetBrains Mono Variable)
- **Icons**: `@phosphor-icons/react`
- **Tailwind**: v4 (theme tokens defined inline via `@theme inline` in `src/styles/globals.css`)

## Workspace consumption

Inside this monorepo, packages can also import Eclipse directly:

```ts
import "eclipse/styles.css";
import { Button } from "eclipse/components/ui/button";
```

Note: consumers need a `lib/utils.ts` re-exporting `cn` from `eclipse/lib/utils` to satisfy the `@/lib/utils` alias used inside Eclipse components. See the root README for the full pattern.

## Adding a new component

```bash
pnpm --filter eclipse shadcn add <component>
pnpm --filter eclipse build:registry
```

The `eclipse-registry` and `base-ui` skills automate the work around updating `registry.json` and consulting upstream Base UI docs. See `.agents/skills/`.

---

More documentation will land here as the system grows.
