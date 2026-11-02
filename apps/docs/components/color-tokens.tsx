const COLORS = [
  ["background", "Page surface."],
  ["canvas", "The surface behind pages and sidebars."],
  ["foreground", "Body text and icons."],
  ["card", "Raised surfaces such as cards."],
  ["card-foreground", "Text on cards."],
  ["popover", "Menus, popovers and tooltips."],
  ["popover-foreground", "Text on popovers."],
  ["primary", "Teal accent; primary buttons use foreground and background."],
  ["primary-foreground", "Text on solid teal fills."],
  ["secondary", "Quiet fills such as secondary buttons."],
  ["muted", "Disabled and subdued fills."],
  ["muted-foreground", "Secondary text."],
  ["accent", "Hover fills."],
  ["accent-foreground", "Text on hover fills."],
  ["destructive", "Errors and destructive actions."],
  ["destructive-foreground", "Text on destructive fills."],
  ["success", "Successful and healthy states."],
  ["warning", "Warnings."],
  ["warning-foreground", "Text on warning fills."],
  ["info", "Neutral information."],
  ["border", "Borders and dividers."],
  ["border-weak", "Low-contrast dividers."],
  ["input", "Input borders."],
  ["input-background", "Input and textarea surfaces."],
  ["ring", "Focus rings."],
] as const;

const CHART_COLORS = [
  ["chart-1", "Chart series 1."],
  ["chart-2", "Chart series 2."],
  ["chart-3", "Chart series 3."],
  ["chart-4", "Chart series 4."],
  ["chart-5", "Chart series 5."],
] as const;

const Swatch = ({ name }: { name: string }) => (
  <span
    className="block size-8 rounded-sm shadow-hairline"
    style={{ background: `var(--${name})` }}
  />
);

/** Public color roles with their light and dark values. */
export const ColorTokens = ({
  palette = "ui",
}: {
  palette?: "ui" | "chart";
}) => (
  <table>
    <thead>
      <tr>
        <th>Light</th>
        <th>Dark</th>
        <th>Token</th>
        <th>Use</th>
      </tr>
    </thead>
    <tbody>
      {(palette === "chart" ? CHART_COLORS : COLORS).map(([name, use]) => (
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
