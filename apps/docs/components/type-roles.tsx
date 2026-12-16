import { CopyButton } from "eclipse/components/ui/copy-button";

const ROLES = [
  [
    "Page title",
    "font-semibold text-2xl",
    "Query insights",
    "The name of the screen. One per screen.",
  ],
  [
    "Section title",
    "font-semibold text-base",
    "Connection pooling",
    "Cards, dialogs, sheets and panes.",
  ],
  [
    "Body",
    "text-sm",
    "Backups run every day.",
    "Controls, menu items and running text.",
  ],
  [
    "Secondary",
    "text-muted-foreground text-sm",
    "Applies to new connections only.",
    "Descriptions and help text.",
  ],
  [
    "Data",
    "text-xs",
    "eu-central-1",
    "Table cells. Add font-mono for identifiers and values.",
  ],
  [
    "Meta",
    "text-muted-foreground text-xs",
    "Updated 12:32 UTC",
    "Timestamps, counts, shortcuts and hints.",
  ],
  [
    "Label",
    "font-mono text-2xs text-muted-foreground uppercase tracking-loose",
    "Region",
    "Column headers and group headings. Navigation group labels drop tracking-loose.",
  ],
] as const;

const scale = [
  ["text-3xl", "30 / 36"],
  ["text-2xl", "24 / 32"],
  ["text-xl", "20 / 28"],
  ["text-lg", "18 / 28"],
  ["text-base", "16 / 24"],
  ["text-sm", "14 / 20"],
  ["text-xs", "12 / 16"],
  ["text-2xs", "11.66 / 16"],
] as const;

export const TypeScale = () => (
  <ul className="token-list overflow-hidden rounded-lg border border-border-weak bg-card">
    {scale.map(([utility, dimensions]) => (
      <li
        className="flex flex-wrap items-center gap-3 border-border-weak border-b px-4 py-3 last:border-none"
        key={utility}
      >
        <span className={`flex-1 text-foreground ${utility}`}>Eclipse</span>
        <span className="font-mono text-xs">{utility}</span>
        <span className="w-20 text-right text-xs tabular-nums">
          {dimensions} px
        </span>
        <CopyButton label={`Copy ${utility}`} value={utility} />
      </li>
    ))}
  </ul>
);

export const TypeRoles = () => (
  <ul className="token-list overflow-hidden rounded-lg border border-border-weak bg-card">
    {ROLES.map(([role, utilities, example, use]) => (
      <li
        className="flex items-center gap-3 border-border-weak border-b p-4 last:border-none"
        key={role}
      >
        <div className="grid min-w-0 flex-1 gap-1">
          <span className="text-foreground">
            <span className={utilities}>{example}</span>
          </span>
          <span className="text-xs">
            <strong>{role}</strong> · {use}
          </span>
          <span className="font-mono text-xs">{utilities}</span>
        </div>
        <CopyButton label={`Copy ${role} utilities`} value={utilities} />
      </li>
    ))}
  </ul>
);
