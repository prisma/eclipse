import { PrismaMark } from "eclipse/components/ui/prisma-mark";
import Link from "next/link";
import type { ReactNode } from "react";

import { DocsSearch } from "@/components/docs-search";
import { DocsSidebar } from "@/components/docs-sidebar";
import { source } from "@/lib/source";

const DocsLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex h-dvh flex-col overflow-hidden bg-sidebar">
    <header className="flex h-11 shrink-0 items-center justify-between pr-3 pl-4">
      <Link className="flex items-center gap-2" href="/">
        <PrismaMark className="size-4.5" />
        <span className="font-semibold text-sm">eclipse</span>
      </Link>
      <DocsSearch
        items={source
          .getPages()
          .filter((page) => page.slugs[0] === "components")
          .map((page) => ({
            description: page.data.description,
            title: page.data.title,
            url: page.url,
          }))}
      />
    </header>
    <div className="flex min-h-0 flex-1">
      <DocsSidebar tree={source.getPageTree()} />
      <main className="docs-panel relative mx-3 mb-3 min-w-0 flex-1 overflow-hidden md:ml-0">
        <div className="h-full overflow-y-auto">{children}</div>
      </main>
    </div>
  </div>
);

export default DocsLayout;
