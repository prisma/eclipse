import { PrismaMark } from "eclipse/components/ui/prisma-mark";
import Link from "next/link";
import type { ReactNode } from "react";

import { DocsSearch } from "@/components/docs-search";
import { DocsSidebar, MobileNavigation } from "@/components/docs-sidebar";
import { source } from "@/lib/source";

const DocsLayout = ({ children }: { children: ReactNode }) => {
  const tree = source.getPageTree();
  return (
    <div className="docs-shell flex h-dvh flex-col overflow-hidden bg-canvas">
      <header className="h-11 shrink-0 border-border-weak border-b bg-sidebar md:h-12">
        <div className="docs-frame flex h-full items-center gap-3">
          <MobileNavigation tree={tree} />
          <Link
            aria-label="Eclipse home"
            className="flex items-center gap-2 font-semibold text-lg"
            href="/"
          >
            <PrismaMark className="size-5" />
            eclipse
          </Link>
        </div>
      </header>
      <div className="docs-frame docs-body grid min-h-0 flex-1">
        <DocsSearch
          items={source.getPages().map((page) => ({
            description: page.data.description,
            title: page.data.title,
            url: page.url,
          }))}
        />
        <DocsSidebar tree={tree} />
        {children}
      </div>
    </div>
  );
};
export default DocsLayout;
