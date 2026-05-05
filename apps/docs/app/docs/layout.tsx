import Link from "next/link";
import type { ReactNode } from "react";

import { DocsSidebar } from "@/components/docs-sidebar";

const DocsLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-full flex-col">
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-border border-b bg-background px-6">
      <Link className="text-sm font-medium tracking-tight" href="/">
        eclipse
      </Link>
      <nav className="flex items-center gap-4 text-muted-foreground text-sm">
        <Link className="text-foreground transition-colors" href="/docs">
          Docs
        </Link>
      </nav>
    </header>
    <div className="flex flex-1">
      <DocsSidebar />
      <main className="flex-1 px-6 py-10">{children}</main>
    </div>
  </div>
);

export default DocsLayout;
