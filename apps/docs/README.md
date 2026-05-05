# docs

Eclipse documentation site — Next.js + Fumadocs Core (no Fumadocs UI preset themes). Layouts and components are built from scratch using the `eclipse` design system.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Content**: Fumadocs MDX (`source.config.ts` → `content/docs/`)
- **Loader**: `fumadocs-core/source` exposing the page tree
- **Styling**: Tailwind v4 + Eclipse design tokens (via `eclipse/styles.css`)

## Routes

- `/` — Landing page (`app/(home)`)
- `/docs` — Docs index (`content/docs/index.mdx`)
- `/docs/[[...slug]]` — Doc pages (any nested MDX file)

## Adding pages

Drop new `.mdx` files inside `content/docs/`. Add `meta.json` files in any subfolder to control sidebar order.

## Registry

Static shadcn registry files are served from `public/r/`. They are produced by running:

```bash
pnpm --filter eclipse build:registry
```

This regenerates `public/r/*.json` from `packages/eclipse/registry.json` so consumers can install Eclipse components via `npx shadcn@latest add <url>/r/<name>.json`.
