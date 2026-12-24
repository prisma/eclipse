# Eclipse

Eclipse is Prisma's design system: design tokens, React components built on [Base UI](https://base-ui.com) and Tailwind CSS, and the rules for using them. Apps install components with the shadcn CLI and own the installed source.

```bash
# components.json: "registries": { "@eclipse": "https://eclipse.prisma.io/r/{name}.json" }
npx shadcn@latest add @eclipse/base @eclipse/button
```

This repository holds the components, the docs site, and the registry the docs site serves.

## Directory layout

```
.
├── apps/
│   └── docs/             # Next.js docs site (Fumadocs Core, no UI preset)
├── packages/
│   └── eclipse/          # Eclipse design system (Base UI + Tailwind)
├── scripts/              # Repo-wide tooling (registry checks, etc.)
├── .agents/skills/       # Project-scoped agent skills
├── .claude/skills/       # Symlinks into .agents/skills/ (Claude discovery)
├── .github/workflows/    # CI
├── pnpm-workspace.yaml   # Workspaces + dependency catalog
├── turbo.json            # Task pipeline
├── AGENTS.md             # Always-loaded coding standards (Ultracite)
└── DESIGN.md             # Visual identity for coding agents (google-labs-code/design.md format)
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
node scripts/check-design.mjs        # compare DESIGN.md colors and radii with eclipse.css
node scripts/check-consumer.mjs      # install and type-check the built registry in a temporary app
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

- **`@base-ui/react`** primitives and **Lucide** icons.
- **Tokens, fonts and base styles** live in `packages/eclipse/src/styles/eclipse.css` and ship as the `base` registry item.
- **shadcn CLI** for adding new components: `pnpm --filter eclipse shadcn add <component>`.
- **shadcn registry**: components are published as a registry from `packages/eclipse/registry.json`, built into `apps/docs/public/r/*.json`. External consumers install via `npx shadcn@latest add <url>/r/<name>.json`.

### Docs site

- **Fumadocs Core** (no Fumadocs UI preset themes) — the layout, sidebar, and MDX renderer are built from scratch using Eclipse components.
- Routes: `/` (home), `/docs` (docs index), `/docs/[[...slug]]` (any MDX file under `apps/docs/content/docs/`).
- Theme tokens come from `eclipse/styles.css`, imported in `apps/docs/app/globals.css`. Each example renders in the light and the dark theme.

## Agent skills

Skills live in `.agents/skills/<name>/SKILL.md` and are symlinked from `.claude/skills/<name>` for Claude discovery. All three are auto-invokable.

| Skill                | When it activates                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **shadcn**           | Working with shadcn components, registries, presets, or `components.json`. Pulled from the official `shadcn/ui` repo.                                                                 |
| **base-ui**          | **Mandatory** pre-flight for any work involving `@base-ui/react` primitives. Forces fetching `https://base-ui.com/react/components/<name>.md` before authoring or editing components. |
| **eclipse-registry** | After adding/editing a component in `packages/eclipse/src/components/ui/`. Keeps `registry.json` and built artifacts in sync.                                                         |

The `base-ui` skill chains into `eclipse-registry` — when adding a component, both run in order.

## CI

| Workflow             | Trigger                                                      | Purpose                                                                                                                                  |
| -------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `lint.yml`           | Every PR                                                     | Runs `ultracite check` across the repo, compares `DESIGN.md` with `eclipse.css` and type-checks Eclipse.                                 |
| `registry-check.yml` | PRs touching Eclipse, registry artifacts, or registry checks | Checks the manifest and generated JSON, then installs all UI items in a clean app with custom aliases and runs strict TypeScript checks. |

GitHub rulesets enforce these checks plus PR review on `main`. Repo admins can bypass for emergencies via the merge-box "Merge without waiting for requirements to be met" option.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Eclipse is licensed under the [Apache License 2.0](LICENSE). See the [third-party notices](apps/docs/public/third-party-notices.txt) for font and shadcn licenses.
