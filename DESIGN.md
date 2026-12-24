---
version: alpha
name: Eclipse
description: Prisma's design system for product interfaces. Neutral, compact and built on Base UI and Tailwind CSS.
omitted:
  - section: components
    reason: Component source is the reference. Install it from the Eclipse registry.
colors:
  prisma-cyan: "#04d5e7"
  prisma-yellow: "#febe29"
  prisma-red: "#fe4352"
  light:
    background: "#ffffff"
    canvas: "oklch(0.97 0.0029 264.54)"
    sidebar: "oklch(0.97 0.0029 264.54)"
    foreground: "#1a1a19"
    card: "#ffffff"
    card-foreground: "#1a1a19"
    popover: "#ffffff"
    popover-foreground: "#1a1a19"
    primary: "#1a1a19"
    primary-foreground: "#ffffff"
    secondary: "oklch(0.9425 0.0027 106.45)"
    muted: "#f0f0ed"
    muted-foreground: "#5d5d58"
    accent: "#e4e4e1"
    accent-foreground: "#1a1a19"
    destructive: "oklch(0.5771 0.2152 27.33)"
    destructive-foreground: "#ffffff"
    border: "#d4d4ce"
    border-weak: "#e4e4de"
    input: "#d4d4ce"
    input-background: "transparent"
    ring: "#0b7f8a"
    success: "#2ab2a0"
    warning: "oklch(0.6461 0.1943 41.12)"
    warning-foreground: "#ffffff"
    info: "#2563eb"
    chart-1: "#4f46e5"
    chart-2: "#6366f1"
    chart-3: "#2ab2a0"
    chart-4: "oklch(0.6461 0.1943 41.12)"
    chart-5: "#5d5d58"
  dark:
    background: "#0e0e0e"
    canvas: "oklch(0.16 0 0)"
    sidebar: "oklch(0.19 0 0)"
    foreground: "oklch(0.94 0 0)"
    card: "#171717"
    card-foreground: "oklch(0.94 0 0)"
    popover: "oklch(0.205 0 0)"
    popover-foreground: "oklch(0.94 0 0)"
    primary: "oklch(0.94 0 0)"
    primary-foreground: "#171717"
    secondary: "#262626"
    muted: "#262626"
    muted-foreground: "#9fa0a6"
    accent: "#262626"
    accent-foreground: "oklch(0.94 0 0)"
    destructive: "#f87171"
    destructive-foreground: "#450a0a"
    border: "#34343a"
    border-weak: "#29292d"
    input: "#34343a"
    input-background: "#171717"
    ring: "#04d5e7"
    success: "#2dd4bf"
    warning: "#fb923c"
    warning-foreground: "#ffffff"
    info: "#60a5fa"
    chart-1: "#a5b4fc"
    chart-2: "#818cf8"
    chart-3: "#5eead4"
    chart-4: "#fdba74"
    chart-5: "#7c828e"
typography:
  page-title:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
  section-title:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  control:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  data:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  label:
    fontFamily: DM Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 3px
  md: 6px
  lg: 12px
  full: 999px
spacing:
  unit: 4px
  control-gap: 8px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
---

# Eclipse

## Overview

Eclipse is for product screens where developers read data and act on it. The interface is neutral and compact: near-black on white, or near-white on near-black. Color carries meaning, not decoration. Hierarchy comes from type weight, muted text and thin edges.

Build with Eclipse components first. Install them with the shadcn CLI from `https://eclipse.prisma.io/r/{name}.json`, and style with Tailwind classes on the tokens above. The [docs](https://eclipse.prisma.io/docs) have every component and example.

## Colors

Choose a color by purpose and use its Tailwind class, such as `bg-card` or `text-muted-foreground`. The class switches with the theme, so never write separate light and dark values.

- **Surfaces:** `canvas` sits behind the page, `background` is the page, `card` holds content, and `popover` is for menus and dialogs. `sidebar` covers the sidebar and header.
- **Text:** `foreground` is for titles, body text and the current item. `muted-foreground` is for labels, metadata and inactive items.
- **Controls:** `primary` is a neutral, not a brand color. `secondary` marks selected navigation, `accent` marks hover, and `ring` marks keyboard focus.
- **Edges:** `border` outlines components, `border-weak` divides content, and `input` outlines form controls.
- **Status:** `destructive`, `success`, `warning` and `info` appear only for those states.
- **Charts:** use `chart-1` to `chart-5` in order. A series keeps its color in the chart, legend and tooltip.
- **Brand:** the `prisma-*` colors belong to the Prisma mark. They are not accents.

## Typography

DM Sans is for text. DM Mono is for identifiers, values, code and labels.

| Role          | Classes                                                             | Use                                                  |
| ------------- | ------------------------------------------------------------------- | ---------------------------------------------------- |
| Page title    | `font-semibold text-2xl`                                            | One per screen                                       |
| Section title | `font-semibold text-base`                                           | Cards, dialogs, sheets and panes                     |
| Body          | `text-sm`                                                           | Controls, menu items and paragraphs                  |
| Secondary     | `text-muted-foreground text-sm`                                     | Descriptions and help text                           |
| Data          | `text-xs`                                                           | Table cells; add `font-mono` for identifiers         |
| Meta          | `text-muted-foreground text-xs`                                     | Timestamps, counts and hints                         |
| Label         | `font-mono text-xs text-muted-foreground uppercase tracking-widest` | Column headers; skip `tracking-widest` in navigation |

Product page titles stop at `text-2xl`. Reserve `text-3xl` for metrics and documentation.

## Layout

Use Tailwind's 4px spacing scale. Start with `gap-2` between controls. `Card` pads its own content, so don't add padding inside it.

Use tables to compare similar items. Use cards for summaries, mixed content, irreversible actions and empty states.

Put the main action on the right, with Cancel or Back just to its left. In a dialog, align the buttons to the right of the footer. In a card or form, align them with the left edge of the last field.

## Elevation & Depth

Surfaces are nearly flat. Use the shadow classes, which adapt to the theme:

- `shadow-hairline` is the half-pixel edge around cards and tables. It replaces a border.
- `shadow-sm` lifts form controls slightly.
- `shadow-md` is for menus, popovers and tooltips.
- `shadow-lg` is for dialogs.

## Shapes

- `rounded-sm` is for small parts inside controls, such as menu items and checkboxes.
- `rounded-md` is for buttons, inputs, badges and menus.
- `rounded-lg` is for cards, tables and dialogs.
- `rounded-full` is for avatars, switches and status dots.

## Motion & Micro-interaction

Motion confirms a change and then stops. Controls change color in 150ms. Sheets slide in from an edge and leave faster than they arrive. Loaders, skeletons and shimmering text may loop while work is pending. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- Use present tense and sentence case.
- Leave periods off headings, labels and buttons.
- Skip emoji and exclamation marks.
- Use short forms in tight table cells, such as `15ms`, `2.4M` and `12:32 UTC`.
- Before an irreversible action, explain what will happen.

## Components

Reuse a component before building one. Use its variants instead of passing colors or radii as props.

- **Button:** use `default` for the main action, `secondary` or `outline` for the others, `ghost` for quiet actions and `destructive` for irreversible ones. Set `loading` while an action is pending.
- **Dialog Confirmation:** required before someone deletes, disconnects, revokes or resets a resource. Keep the action disabled until they type the resource name or confirm just as clearly.
- **Table:** set `surface="embedded"` when the table sits inside a card.
- **Badge:** a short uppercase status, category or count.
- **Icons:** use Lucide and size them with a class such as `size-4`.

## Do's and Don'ts

- Do add a missing token or building block to Eclipse instead of a local copy.
- Do keep data fetching in the app and pass results to components through props.
- Don't use raw colors or arbitrary values such as `p-[13px]`.
- Don't use large banners, decorative gradients or oversized text on product screens.
- Don't use a status color for emphasis.
- Don't treat a single click, a menu choice or an undo notification as confirmation.
