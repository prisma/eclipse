// ponytail: fixed public URL until Eclipse's domain is decided.
const REGISTRY_URL =
  process.env.NEXT_PUBLIC_ECLIPSE_URL ?? "https://eclipse.prisma.build";

/** The `shadcn add` command for one registry item. */
export const Install = ({ item }: { item: string }) => (
  <pre>
    <code>{`npx shadcn@latest add ${REGISTRY_URL}/r/${item}.json`}</code>
  </pre>
);
