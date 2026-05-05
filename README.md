# eclipse-design-system

The monorepo that houses **Eclipse**, Prisma's design system, alongside the docs site that documents and serves it as a shadcn registry.

## Directory layout

```
.
├── apps/
│   └── docs/             # Next.js docs site (Fumadocs Core, no UI preset)
├── packages/
│   └── eclipse/          # Eclipse design system (shadcn + Base UI, lyra preset)
├── scripts/              # Repo-wide tooling (registry checks, etc.)
├── .agents/skills/       # Project-scoped agent skills
├── .claude/skills/       # Symlinks into .agents/skills/ (Claude discovery)
├── .github/workflows/    # CI
├── pnpm-workspace.yaml   # Workspaces + dependency catalog
├── turbo.json            # Task pipeline
└── AGENTS.md             # Always-loaded coding standards (Ultracite)
```

## Prerequisites

- **Node.js** 22+
- **pnpm** (pinned via `packageManager` in `package.json` — currently `9.15.4`)
- **Git** with hooks enabled (Husky installs them automatically on `pnpm install`)

## Getting started

```bash
pnpm install
pnpm --filter docs dev               # docs at http://localhost:3000
pnpm --filter eclipse build:registry # rebuild apps/docs/public/r/
pnpm check                           # lint + format check (Ultracite)
pnpm fix                             # auto-fix lint + format
```

## Patterns

### Monorepo

- **pnpm workspaces** with a catalog in `pnpm-workspace.yaml` for shared dep versions (`react`, `next`, `tailwindcss`, `fumadocs-*`, etc.). Apps reference catalog entries with `"<dep>": "catalog:"`.
- **Internal packages** (e.g. `eclipse`) are referenced via `"workspace:*"` — the catalog does not accept workspace specifiers.
- **Turbo** orchestrates `dev`, `build`, and `lint` tasks across packages.
- **`@/*` path-alias bridge**: components in `eclipse/components/ui/*` use `@/lib/utils`, which resolves against the consuming app's tsconfig. Every consuming app needs a one-line `lib/utils.ts` that re-exports `cn` from `eclipse/lib/utils`.

### Code quality

- **Ultracite** (oxlint + oxfmt) drives formatting and linting; rules live in `oxlint.config.ts` and `oxfmt.config.ts`. Coding standards in `AGENTS.md`.
- **Husky pre-commit** runs `ultracite fix` and re-stages formatted files automatically.
- One project-wide override: `func-style: off` for `packages/eclipse/src/**` so shadcn-generated `function Component()` declarations don't fight the lint preset.

### Eclipse design system

- **`@base-ui/react`** primitives (not Radix), `lyra` preset, Phosphor icons.
- **shadcn CLI** for adding new components: `pnpm --filter eclipse shadcn add <component>`.
- **shadcn registry**: components are published as a registry from `packages/eclipse/registry.json`, built into `apps/docs/public/r/*.json`. External consumers install via `npx shadcn@latest add <url>/r/<name>.json`.

### Docs site

- **Fumadocs Core** (no Fumadocs UI preset themes) — the layout, sidebar, and MDX renderer are built from scratch using Eclipse components.
- Routes: `/` (home), `/docs` (docs index), `/docs/[[...slug]]` (any MDX file under `apps/docs/content/docs/`).
- Theme tokens come from `eclipse/styles.css`, imported in `apps/docs/app/globals.css`.

## Agent skills

Skills live in `.agents/skills/<name>/SKILL.md` and are symlinked from `.claude/skills/<name>` for Claude discovery. All three are auto-invokable.

| Skill                | When it activates                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **shadcn**           | Working with shadcn components, registries, presets, or `components.json`. Pulled from the official `shadcn/ui` repo.                                                                 |
| **base-ui**          | **Mandatory** pre-flight for any work involving `@base-ui/react` primitives. Forces fetching `https://base-ui.com/react/components/<name>.md` before authoring or editing components. |
| **eclipse-registry** | After adding/editing a component in `packages/eclipse/src/components/ui/`. Keeps `registry.json` and built artifacts in sync.                                                         |

The `base-ui` skill chains into `eclipse-registry` — when adding a component, both run in order.

## CI

| Workflow             | Trigger                                                                          | Purpose                                                                                                                                                                                  |
| -------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lint.yml`           | Every PR                                                                         | Runs `ultracite check` across the repo.                                                                                                                                                  |
| `registry-check.yml` | PRs touching `packages/eclipse/**`, `apps/docs/public/r/**`, or the check script | Verifies every component is registered in `registry.json`, that registered files exist, and that committed registry artifacts match a fresh `shadcn build` (structural JSON comparison). |

GitHub rulesets enforce these checks plus PR review on `main`. Repo admins can bypass for emergencies via the merge-box "Merge without waiting for requirements to be met" option.

## License

Internal — Prisma.
