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

/** Every Eclipse type role, rendered in its own utilities. */
export const TypeRoles = () => (
  <table>
    <thead>
      <tr>
        <th>Example</th>
        <th>Role</th>
        <th>Utilities</th>
        <th>Use</th>
      </tr>
    </thead>
    <tbody>
      {ROLES.map(([role, utilities, example, use]) => (
        <tr key={role}>
          <td className="whitespace-nowrap">
            <span className={utilities}>{example}</span>
          </td>
          <td>{role}</td>
          <td>
            <code>{utilities}</code>
          </td>
          <td>{use}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
