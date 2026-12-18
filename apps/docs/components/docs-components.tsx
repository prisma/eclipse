import { CodeBlock } from "eclipse/components/ui/code";
import { CopyButton } from "eclipse/components/ui/copy-button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "eclipse/components/ui/table";
import { ChevronDown, FileCode2 } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { PreviewPair } from "@/components/preview";

const summaryClass =
  "flex cursor-pointer list-none items-center gap-2 rounded-md px-4 py-2.5 font-medium text-muted-foreground text-xs hover:text-foreground focus-visible:outline-ring [&::-webkit-details-marker]:hidden";

const CodeSample = ({
  children,
  source,
  title,
}: {
  children: ReactNode;
  source: string;
  title: string;
}) => (
  <figure className="min-w-0 overflow-hidden rounded-md border border-border-weak bg-muted/35">
    <figcaption className="flex items-center gap-2 border-border-weak border-b bg-muted/50 py-1.5 pr-2 pl-4 font-mono text-xs">
      <FileCode2 aria-hidden className="size-4" />
      <span className="flex-1 font-medium text-foreground">{title}</span>
      <CopyButton label={`Copy code from ${title}`} value={source} />
    </figcaption>
    {children}
  </figure>
);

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

const ReferenceTable = (props: ComponentProps<"table">) => (
  <div className="docs-card docs-table min-w-0 rounded-lg [&>[data-slot=table-container]]:rounded-lg bg-card text-foreground shadow-hairline">
    <Table surface="embedded" {...props} />
  </div>
);

export const docsComponents = {
  CodeSample,
  ExampleCode,
  Preview,
  table: ReferenceTable,
  tbody: TableBody,
  td: TableCell,
  th: TableHead,
  thead: TableHeader,
  tr: TableRow,
};
