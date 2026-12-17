import { CodeBlock } from "eclipse/components/ui/code";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "eclipse/components/ui/table";
import { ChevronDown, ListTree } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { PreviewPair } from "@/components/preview";

const summaryClass =
  "flex cursor-pointer list-none items-center gap-2 rounded-md px-4 py-2.5 font-medium text-muted-foreground text-xs hover:text-foreground focus-visible:outline-ring [&::-webkit-details-marker]:hidden";

const ExampleCode = ({
  embedded = false,
  source,
}: {
  embedded?: boolean;
  source: string;
}) => (
  <details
    className={`example-code group/code min-w-0 text-foreground ${embedded ? "" : "docs-card rounded-lg bg-card shadow-hairline"}`}
  >
    <summary className={summaryClass}>
      <ChevronDown
        aria-hidden
        className="size-3.5 -rotate-90 group-open/code:rotate-0"
      />
      <span className="group-open/code:hidden">Show code</span>
      <span className="hidden group-open/code:inline">Hide code</span>
    </summary>
    <CodeBlock
      className="max-h-96 overflow-auto border-border-weak border-t"
      language="tsx"
      variant="embedded"
    >
      {source}
    </CodeBlock>
  </details>
);

export const Preview = ({
  children,
  compact,
  source,
}: {
  children: ReactNode;
  compact?: boolean;
  source: string;
}) => (
  <div className="docs-card not-prose min-w-0 overflow-hidden rounded-lg border border-border-weak bg-card">
    <PreviewPair compact={compact}>{children}</PreviewPair>
    <ExampleCode embedded source={source} />
  </div>
);

const PropsReference = ({ children }: { children: ReactNode }) => (
  <details
    className="docs-card group/props mt-4 rounded-lg bg-card shadow-hairline"
    id="props"
  >
    <summary className={summaryClass}>
      <ListTree aria-hidden className="size-4" />
      <span className="flex-1 text-foreground text-sm">Props</span>
      <ChevronDown aria-hidden className="size-4 group-open/props:rotate-180" />
    </summary>
    <div className="flex min-w-0 flex-col gap-4 border-border border-t p-4 text-sm [&>h3:first-child]:mt-0">
      {children}
    </div>
  </details>
);

const ReferenceTable = (props: ComponentProps<"table">) => (
  <div className="docs-card docs-table min-w-0 rounded-lg [&>[data-slot=table-container]]:rounded-lg bg-card text-foreground shadow-hairline">
    <Table surface="embedded" {...props} />
  </div>
);

export const docsComponents = {
  ExampleCode,
  Preview,
  PropsReference,
  table: ReferenceTable,
  tbody: TableBody,
  td: TableCell,
  th: TableHead,
  thead: TableHeader,
  tr: TableRow,
};
