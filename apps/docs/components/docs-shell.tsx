"use client";

import { PrismaMark } from "eclipse/components/ui/prisma-mark";
import type { Root } from "fumadocs-core/page-tree";
import { useTheme } from "next-themes";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode, UIEvent } from "react";

import { DocsSidebar } from "@/components/docs-sidebar";
import { ThemePicker } from "@/components/theme-picker";

const MirrorContext = createContext(false);

export const useMirror = () => useContext(MirrorContext);

// MDX supplies static anchors and form IDs. A second copy must not
// redirect label clicks or fragment navigation into the other article.
export const scopeDarkCopy = (root: HTMLElement | null) => {
  if (!root) {
    return;
  }
  for (const heading of root.querySelectorAll("h2[id], h3[id]")) {
    heading.removeAttribute("id");
  }
  for (const label of root.querySelectorAll<HTMLLabelElement>("label[for]")) {
    const control = root.querySelector<HTMLElement>(
      `#${CSS.escape(label.htmlFor)}`
    );
    if (control && label.control !== control) {
      control.id = `dark-${control.id}`;
      label.htmlFor = control.id;
    }
  }
};

// Repeat the article inside the route, keeping one router and scroll surface.
export const DocsPages = ({ children }: { children: ReactNode }) => {
  const mirrored = useMirror();

  if (!mirrored) {
    return children;
  }

  return (
    <div className="grid min-h-full grid-cols-2">
      <section aria-label="Light theme" className="paper min-w-0">
        {children}
      </section>
      <section
        aria-label="Dark theme"
        ref={scopeDarkCopy}
        className="paper dark min-w-0 text-foreground"
      >
        {children}
      </section>
    </div>
  );
};

interface DocsShellProps {
  children: ReactNode;
  search: ReactNode;
  tree: Root;
}

export const DocsShell = ({ children, search, tree }: DocsShellProps) => {
  const { theme } = useTheme();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 72rem)");
    const update = () => setWide(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const left = useRef<HTMLElement>(null);
  const right = useRef<HTMLElement>(null);
  const syncScroll = ({ currentTarget }: UIEvent<HTMLElement>) => {
    const other = currentTarget === left.current ? right.current : left.current;
    if (other && other.scrollTop !== currentTarget.scrollTop) {
      other.scrollTop = currentTarget.scrollTop;
    }
  };

  const mirrored = wide && theme === "system";

  useEffect(() => {
    if (mirrored && left.current && right.current) {
      right.current.scrollTop = left.current.scrollTop;
    }
  }, [mirrored]);

  return (
    <MirrorContext value={mirrored}>
      <div
        className="site-shell docs-shell flex h-dvh flex-col overflow-hidden bg-canvas"
        data-mirror={mirrored}
      >
        <div aria-hidden className="dark split-canvas bg-canvas" />
        <header className="relative flex h-11 shrink-0 items-center justify-between px-4">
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
          {mirrored && (
            <Link
              className="dark flex items-center gap-2 text-foreground"
              href="/"
            >
              <span className="font-semibold text-sm">eclipse</span>
              <PrismaMark className="size-4.5" />
            </Link>
          )}
        </header>
        <div className="docs-body relative grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)]">
          {search}
          <DocsSidebar tree={tree} ref={left} onScroll={syncScroll} />
          <main className="docs-panel paper relative mx-3 mb-3 min-w-0 overflow-hidden md:col-start-2 md:row-span-2 md:row-start-1 md:ml-0">
            <div className="relative h-full overflow-y-auto">{children}</div>
            {!mirrored && <div aria-hidden className="dark split-paper" />}
          </main>
          {mirrored && (
            <DocsSidebar
              reflected
              tree={tree}
              ref={right}
              onScroll={syncScroll}
            />
          )}
        </div>
      </div>
    </MirrorContext>
  );
};
