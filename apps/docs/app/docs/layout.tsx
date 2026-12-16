import { PrismaMark } from "eclipse/components/ui/prisma-mark";
import Link from "next/link";
import type { ReactNode } from "react";

import { DocsSearch } from "@/components/docs-search";
import { DocsSidebar } from "@/components/docs-sidebar";
import { ThemePicker } from "@/components/theme-picker";
import { source } from "@/lib/source";

const DocsLayout = ({ children }: { children: ReactNode }) => (
  <div className="site-shell docs-shell flex h-dvh flex-col overflow-hidden bg-canvas">
    <div aria-hidden className="dark split-canvas bg-canvas" />
    <header className="relative flex h-11 shrink-0 items-center px-4">
      <Link
        aria-label="Eclipse home"
        className="flex items-center gap-2"
        href="/"
      >
        <PrismaMark className="size-4.5" />
        <span className="hidden font-semibold text-sm min-[420px]:inline">
          eclipse
        </span>
      </Link>
      <ThemePicker />
    </header>
    <div className="docs-body relative grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)]">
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
      <DocsSidebar tree={source.getPageTree()} />
      <main className="docs-panel paper relative mx-3 mb-3 min-w-0 overflow-hidden md:col-start-2 md:row-span-2 md:row-start-1 md:ml-0">
        <div className="docs-scroll relative h-full">{children}</div>
        <div aria-hidden className="dark split-paper" />
      </main>
    </div>
  </div>
);

export default DocsLayout;
