import Link from "next/link";
import type { ReactNode } from "react";

const HomeLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-full flex-col">
    <header className="flex h-14 items-center justify-between border-border border-b px-6">
      <Link className="text-sm font-medium tracking-tight" href="/">
        eclipse
      </Link>
      <nav className="flex items-center gap-4 text-muted-foreground text-sm">
        <Link className="transition-colors hover:text-foreground" href="/docs">
          Docs
        </Link>
      </nav>
    </header>
    <main className="flex-1">{children}</main>
  </div>
);

export default HomeLayout;
