import { CopyButton } from "eclipse/components/ui/copy-button";
import { Terminal } from "lucide-react";

export const Install = ({ item }: { item?: string }) => {
  const command = item ? "npx shadcn@latest add" : "npx shadcn@latest";
  const target = item ? `@eclipse/${item}` : "init";
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-lg border border-border-weak bg-muted/35 py-2 pr-2 pl-4">
      <Terminal aria-hidden className="size-4 shrink-0" />
      <pre className="min-w-0 flex-1 whitespace-pre-wrap font-mono text-foreground text-xs [overflow-wrap:anywhere]">
        <code>
          {command} <span className="font-medium text-info">{target}</span>
        </code>
      </pre>
      <CopyButton
        label={item ? "Copy install command" : "Copy setup command"}
        value={`${command} ${target}`}
      />
    </div>
  );
};
