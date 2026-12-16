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
      <header className="border-border-weak border-b bg-sidebar">
        <div className="docs-frame flex h-14 items-center gap-3 md:h-16">
          <MobileNavigation tree={tree} />
          <Link
            aria-label="Eclipse home"
            className="flex items-center gap-2 font-semibold text-lg"
            href="/"
          >
            <PrismaMark className="size-5" />
            eclipse
          </Link>
          <nav
            aria-label="Quick links"
            className="ml-auto flex items-center gap-5 text-muted-foreground text-sm max-md:mr-10"
          >
            <Link className="hover:text-foreground" href="/docs/colors">
              Colors
            </Link>
            <Link className="hover:text-foreground" href="/docs/typography">
              Typography
            </Link>
          </nav>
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
