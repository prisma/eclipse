/** The `shadcn add` command for one registry item. */
export const Install = ({ item }: { item: string }) => (
  <pre>
    <code>{`npx shadcn@latest add @eclipse/${item}`}</code>
  </pre>
);
