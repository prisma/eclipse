---
name: base-ui
description: Mandatory workflow for any work involving @base-ui/react primitives. ALWAYS use when adding a new component to packages/eclipse/src/components/ui/, when running `shadcn add` for an Eclipse component, when editing a file that imports from `@base-ui/react/*`, or when debugging Base UI runtime warnings (e.g. `nativeButton`, `render` prop, `useRender`). The Eclipse design system is built on `@base-ui/react`, not Radix \u2014 APIs differ from typical shadcn/Radix examples, so primitive docs MUST be fetched and consulted before authoring or modifying any Base UI-backed component.
disable-model-invocation: false
---

# base-ui

Eclipse uses `@base-ui/react` (Base UI) as its primitive library, configured in `packages/eclipse/components.json` as `"base": "base"`. APIs diverge from Radix and from typical shadcn examples. This skill is **mandatory** any time a Base UI primitive is touched.

## Mandatory pre-flight (do this first)

Copy this checklist and work through it before authoring, editing, or reviewing any Base UI-backed component:

```
[ ] 1. List every `@base-ui/react/*` import in the component
[ ] 2. For each primitive, fetch `https://base-ui.com/react/components/<primitive>.md`
[ ] 3. Verify the component's API usage against the fetched doc (props, sub-components, defaults)
[ ] 4. Check the gotchas table below for each primitive in use
[ ] 5. Only after the above: write or modify the component
```

**Skipping this step has shipped bugs.** The `nativeButton` runtime warning, missing sub-component grouping, and `render` prop misuse have all bitten this codebase because docs weren't consulted first.

### Step 1: Identify imports

Look for lines like:

```tsx
import { Button } from "@base-ui/react/button";
import { Dialog } from "@base-ui/react/dialog";
import { Select } from "@base-ui/react/select";
```

The path after `@base-ui/react/` is the primitive name to fetch docs for (`button`, `dialog`, `select`).

### Step 2: Fetch the primitive doc

For each imported primitive, fetch the matching markdown URL:

```
https://base-ui.com/react/components/<primitive>.md
```

Examples:

- `@base-ui/react/button` → `https://base-ui.com/react/components/button.md`
- `@base-ui/react/dialog` → `https://base-ui.com/react/components/dialog.md`
- `@base-ui/react/select` → `https://base-ui.com/react/components/select.md`

The full primitive index is at `https://base-ui.com/llms.txt`.

Use the Read or WebFetch tool — never paraphrase from memory. Base UI is pre-1.0-frequent and APIs change.

### Step 3: Verify usage

Cross-reference the doc against the component's code:

- Are all required sub-components present? (e.g. `Dialog.Title` is required for a11y)
- Are props spelled correctly? (e.g. `keepMounted` vs `keepOpen`)
- Are defaults aware? (e.g. `Button` defaults `nativeButton: true`)
- Is the `render` prop forwarded correctly?

## Composition: `render` prop, not `asChild`

Radix uses `asChild`. Base UI uses `render`. Pass a JSX element or a function:

```tsx
<Tabs.Tab render={<MyCustomTab />} />

<Tabs.Tab render={(props, state) => <MyCustomTab {...props} active={state.selected} />} />
```

When wrapping a Base UI primitive in Eclipse, **always forward `render`** (and primitive-specific props like `nativeButton`) to the primitive — don't shadow them. The button.tsx in `packages/eclipse/src/components/ui/` is the reference pattern.

## `nativeButton` (Button-likes only)

Components built on Base UI's `Button` primitive (`Button`, `Toggle`, `MenuTrigger`, etc.) default to `nativeButton: true`, which asserts the rendered element is a real `<button>`. Passing a non-button via `render` triggers a runtime warning **and** breaks form semantics.

```tsx
// Wrong \u2014 Link renders <a>, not <button>
<Button render={<Link href="/docs">Docs</Link>} />

// Correct
<Button nativeButton={false} render={<Link href="/docs">Docs</Link>} />

// Correct \u2014 render is a real button
<Button render={<button form="login" type="submit" />}>Sign in</Button>
```

Rule of thumb: if `render` swaps in `<a>`, `<Link>`, `<div>`, or any custom component that doesn't ultimately render `<button>`, set `nativeButton={false}`.

## Sub-component grouping

Items rendered outside their group container will throw or behave incorrectly. Always check the primitive doc for required structure. Common cases:

- `Select.Item` \u2192 `Select.Group`
- `Menu.Item` \u2192 `Menu.Group`
- `Tabs.Tab` \u2192 `Tabs.List`
- `Toolbar.Button` \u2192 `Toolbar.Root`
- `Dialog.Popup` requires `Dialog.Title` for a11y (use `className="sr-only"` if visually hidden)

## Forms

Base UI's `Field`, `Form`, `Fieldset` provide validation and labeling. Validation state goes on `Field` via `data-invalid`, and on the control via `aria-invalid`:

```tsx
<Field.Root data-invalid={hasError}>
  <Field.Label>Email</Field.Label>
  <Field.Control aria-invalid={hasError} />
  <Field.Description>Invalid email.</Field.Description>
</Field.Root>
```

For details: `https://base-ui.com/react/handbook/forms.md`.

## Gotchas table

| Symptom                             | Cause                                                     | Fix                                                                                                |
| ----------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `nativeButton is true` warning      | `render` swaps `<button>` for non-button                  | `nativeButton={false}`                                                                             |
| `Cannot read property 'forwardRef'` | Imported from wrong subpath                               | Use `@base-ui/react/<component>`, not the root                                                     |
| Portal not styled                   | Theme tokens aren't in portal scope                       | Wrap app in theme provider or apply tokens to `:root` (Eclipse already does this in `globals.css`) |
| `useRender` ref errors              | Render fn returns element without forwarding ref          | Always spread props: `(props) => <Custom {...props} />`                                            |
| Missing required sub-component      | Sub-component implicit in shadcn but mandatory in Base UI | Fetch the doc, verify required structure                                                           |

## Adding a new component to Eclipse

After `shadcn add <component>` lands a new file in `packages/eclipse/src/components/ui/`:

1. Run the **Mandatory pre-flight** checklist above.
2. Fix any deviations from the fetched docs.
3. Hand off to the **eclipse-registry** skill to update `registry.json` and rebuild registry artifacts.

## Reference URLs

Fetch on demand — do not paste into context preemptively:

- `https://base-ui.com/llms.txt` \u2014 full index of primitives + utilities
- `https://base-ui.com/react/components/<name>.md` \u2014 per-component API
- `https://base-ui.com/react/handbook/composition.md` \u2014 `render` prop, `useRender`
- `https://base-ui.com/react/handbook/styling.md` \u2014 Tailwind v4 patterns
- `https://base-ui.com/react/handbook/forms.md` \u2014 forms with `Field`, `Form`, `Fieldset`

## Notes

- Imports use the subpath form: `import { Button } from "@base-ui/react/button"`. Never use `@base-ui/react` root import.
- Eclipse's `components.json` has `"iconLibrary": "phosphor"`, so generated components use `@phosphor-icons/react`. When the Base UI docs show lucide icons in examples, mentally swap the icon name.
