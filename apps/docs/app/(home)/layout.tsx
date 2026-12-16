"use client";

import { PrismaMark } from "eclipse/components/ui/prisma-mark";
import Link from "next/link";
import type { ReactNode } from "react";

import { ThemePicker, useDocsTheme } from "@/components/theme-picker";

const HomeLayout = ({ children }: { children: ReactNode }) => {
  const { theme } = useDocsTheme();
  return (
    <div className="site-shell flex min-h-full flex-col bg-canvas">
      <div aria-hidden className="dark split-canvas bg-canvas" />
      <header className="relative flex h-11 items-center justify-between pr-3 pl-4">
        <Link
          aria-label="Eclipse home"
          className="flex items-center gap-2"
          href="/"
        >
          <PrismaMark className="size-4.5" />
          <span className="hidden font-semibold text-sm min-[480px]:inline">
            eclipse
          </span>
        </Link>
        <ThemePicker />
        <nav
          className={`${theme === "system" ? "dark" : ""} flex items-center gap-1.5 text-muted-foreground text-xs sm:gap-4 sm:text-sm`}
        >
          <Link
            className="transition-colors hover:text-foreground"
            href="/docs"
          >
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
      <main className="docs-panel paper relative mx-3 mb-3 flex-1 overflow-hidden">
        {children}
        <div aria-hidden className="dark split-paper" />
      </main>
    </div>
  );
};

export default HomeLayout;
