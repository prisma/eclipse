import { PrismaMark } from "eclipse/components/ui/prisma-mark";
import Link from "next/link";
import type { ReactNode } from "react";

const HomeLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-full flex-col bg-canvas">
    <header className="flex h-11 items-center justify-between pr-3 pl-4">
      <Link className="flex items-center gap-2" href="/">
        <PrismaMark className="size-4.5" />
        <span className="font-semibold text-sm">eclipse</span>
      </Link>
      <nav className="flex items-center gap-4 text-muted-foreground text-sm">
        <Link className="transition-colors hover:text-foreground" href="/docs">
          Docs
        </Link>
        <a
          className="transition-colors hover:text-foreground"
          href="https://github.com/prisma/eclipse"
          rel="noopener"
          target="_blank"
        >
          GitHub
        </a>
      </nav>
    </header>
    <main className="flex-1">{children}</main>
  </div>
);

export default HomeLayout;
