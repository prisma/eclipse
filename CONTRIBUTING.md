# Contributing to Eclipse

Thank you for helping. Eclipse is Prisma's design system, and Prisma's products install it from this repository.

## Before you start

- Report security vulnerabilities privately to [security@prisma.io](mailto:security@prisma.io). Keep credentials, private links, and customer data out of issues, pull requests, and logs.
- Open an issue for a new component or token so we can agree on the need first. Small fixes can go straight to a pull request.
- Read the [rules](apps/docs/content/docs/rules.mdx). Every change follows them.

## Set up

```bash
pnpm install
pnpm --filter docs dev    # docs at http://localhost:3000
```

## Change a component

1. Edit or add the file in `packages/eclipse/src/components/ui/`. Build on [Base UI](https://base-ui.com) primitives and style with Tailwind classes on the tokens in `packages/eclipse/src/styles/eclipse.css`.
2. Add or update its docs page in `apps/docs/content/docs/components/`, with examples of every variant and state.
3. Add or update its entry in `packages/eclipse/registry.json`. Name Eclipse dependencies with the namespace (`"@eclipse/button"`), or the shadcn CLI installs shadcn's own component of that name. Then rebuild the registry:

   ```bash
   pnpm --filter eclipse build:registry
   ```

4. Run `pnpm check`, and commit the rebuilt files in `apps/docs/public/r/` with your change.

## Pull requests

- CI fails when the committed registry differs from a fresh build, and when lint fails.
- Pushes to branches in this repository deploy a preview of the docs and its registry. Fork pull requests do not trigger deployment. To try your change in an app, point `@eclipse` in the app's `components.json` at `<preview-url>/r/{name}.json` and run `npx shadcn@latest add @eclipse/<item>`.
- Keep one change per pull request.

## Licence

By contributing, you agree that your contributions are licensed under the [Apache License 2.0](LICENSE).
