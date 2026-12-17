import { CopyButton } from "eclipse/components/ui/copy-button";

const groups = {
  brand: {
    "prisma-cyan": "Prisma cyan",
    "prisma-red": "Prisma red",
    "prisma-yellow": "Prisma yellow",
  },
  charts: {
    "chart-1": "First series",
    "chart-2": "Second series",
    "chart-3": "Third series",
    "chart-4": "Fourth series",
    "chart-5": "Fifth series",
  },
  controls: {
    border: "Component boundaries",
    "border-weak": "Subtle dividers",
    input: "Form control borders",
    "input-background": "Form control fill",
    primary: "High-emphasis controls",
    "primary-foreground": "Text on primary controls",
    ring: "Keyboard focus",
  },
  status: {
    destructive: "Errors and destructive actions",
    "destructive-foreground": "Text on destructive actions",
    info: "Informational messages",
    success: "Successful operations",
    warning: "Conditions that need attention",
    "warning-foreground": "Text on a warning fill",
  },
  surfaces: {
    accent: "Hover feedback",
    background: "Page surface",
    canvas: "Workspace behind the page",
    card: "Cards and panels",
    muted: "Subdued fills and disabled controls",
    popover: "Menus, popovers and tooltips",
    secondary: "Secondary actions and selected navigation",
    sidebar: "Sidebar and header",
  },
  text: {
    "accent-foreground": "Content on an accent fill",
    "card-foreground": "Content on a card",
    foreground: "Body text and icons",
    "muted-foreground": "Captions and supporting text",
    "popover-foreground": "Content in an overlay",
  },
};

export const ColorTokens = ({ group }: { group: keyof typeof groups }) => (
  <ul className="token-list overflow-hidden rounded-lg border border-border-weak bg-card">
    {Object.entries(groups[group]).map(([name, use]) => (
      <li
        className="flex items-center gap-3 border-border-weak border-b p-3 last:border-none sm:gap-4"
        key={name}
      >
        <div className="flex shrink-0 overflow-hidden rounded-md border border-border-weak">
          {["light", "dark"].map((theme) => (
            <span
              key={theme}
              className={`${theme} bg-background`}
              title={`${theme} · --${name}`}
            >
              <span
                className="block h-10 w-7 sm:w-10"
                style={{ backgroundColor: `var(--${name})` }}
              />
            </span>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span className="break-all font-mono text-foreground text-xs">
            --{name}
          </span>
          <span className="text-xs">{use}</span>
        </div>
        <CopyButton label={`Copy --${name}`} value={`var(--${name})`} />
      </li>
    ))}
  </ul>
);
