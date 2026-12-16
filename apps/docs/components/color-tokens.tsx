const COLORS = [
  ["background", "Page surface."],
  ["canvas", "The surface behind the page."],
  ["sidebar", "The workspace sidebar and header."],
  ["foreground", "Body text and icons."],
  ["card", "Cards match the page in light mode and are lighter in dark mode."],
  ["popover", "Menus, popovers and tooltips."],
  ["primary", "Primary actions; near-black on light, near-white on dark."],
  ["success", "Success states."],
  ["secondary", "Quiet fills such as secondary buttons."],
  ["muted", "Disabled and subdued fills."],
  ["muted-foreground", "Secondary text."],
  ["accent", "Hover fills."],
  ["destructive", "Errors and destructive actions."],
  ["warning", "Warnings."],
  ["info", "Neutral information."],
  ["border", "Borders and dividers."],
  ["border-weak", "Low-contrast dividers."],
  ["input", "Input borders."],
  ["ring", "Focus rings."],
  ["chart-1", "Chart series 1."],
  ["chart-2", "Chart series 2."],
  ["chart-3", "Chart series 3."],
  ["chart-4", "Chart series 4."],
  ["chart-5", "Chart series 5."],
  ["prisma-cyan", "Prisma brand color; same in both themes."],
  ["prisma-yellow", "Prisma brand color; same in both themes."],
  ["prisma-red", "Prisma brand color; same in both themes."],
] as const;

const Swatch = ({ name }: { name: string }) => (
  <span
    className="block size-8 rounded-sm shadow-hairline"
    style={{ background: `var(--${name})` }}
  />
);

/** Every Eclipse color token with its light and dark value. */
export const ColorTokens = () => (
  <table className="color-tokens">
    <thead>
      <tr>
        <th>Light</th>
        <th>Dark</th>
        <th>Token</th>
        <th>Use</th>
      </tr>
    </thead>
    <tbody>
      {COLORS.map(([name, use]) => (
        <tr key={name}>
          <td>
            <Swatch name={name} />
          </td>
          <td className="dark bg-background">
            <Swatch name={name} />
          </td>
          <td>
            <code>{`--${name}`}</code>
          </td>
          <td>{use}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
