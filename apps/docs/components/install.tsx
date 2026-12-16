import { CopyButton } from "eclipse/components/ui/copy-button";

export const Install = ({ item }: { item: string }) => {
  const command = `npx shadcn@latest add @eclipse/${item}`;
  return (
    <div className="flex min-w-0 items-center gap-1 rounded-lg border border-border-weak bg-muted/35 py-2 pr-1.5 pl-2.5 text-foreground sm:gap-2 sm:pr-2 sm:pl-4">
      <pre className="min-w-0 flex-1 whitespace-pre-wrap font-mono text-2xs [overflow-wrap:anywhere] sm:text-xs">
        <code>{command}</code>
      </pre>
      <CopyButton label="Copy install command" value={command} />
    </div>
  );
};
