"use client";

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "eclipse/components/ui/sheet";
import { ThemeSwitcher } from "eclipse/components/ui/theme-switcher";
import type { Node, Root } from "fumadocs-core/page-tree";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { useDocsTheme } from "@/components/theme-picker";

const renderNode = (node: Node, key: string, pathname: string) => {
  if (node.type === "separator") {
    return (
      <li
        className="mt-7 mb-2 px-1 font-medium text-foreground text-sm first:mt-0"
        key={key}
      >
        {node.name}
      </li>
    );
  }

  if (node.type === "folder") {
    return (
      <li className="mt-7 first:mt-0" key={key}>
        <div className="mb-2 px-1 font-medium text-foreground text-sm">
          {node.name}
        </div>
        <ul className="grid gap-0.75">
          {node.children.map((child, idx) =>
            renderNode(child, `${key}-${idx}`, pathname)
          )}
        </ul>
      </li>
    );
  }

  return (
    <li key={key}>
      <Link
        aria-current={node.url === pathname ? "page" : undefined}
        className="flex min-h-7.5 items-center truncate rounded-md border border-transparent px-2.5 py-1 text-muted-foreground text-sm transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-medium aria-[current=page]:text-foreground"
        href={node.url}
      >
        {node.name}
      </Link>
    </li>
  );
};

const Navigation = ({ tree }: { tree: Root }) => {
  const pathname = usePathname();
  const { theme, setTheme } = useDocsTheme();
  const list = useRef<HTMLElement>(null);
  useEffect(() => {
    list.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  return (
    <>
      <nav
        ref={list}
        aria-label="Documentation"
        className="docs-scroll min-h-0 flex-1"
      >
        <ul className="grid gap-0.75">
          {tree.children.map((node, idx) =>
            renderNode(node, `root-${idx}`, pathname)
          )}
        </ul>
      </nav>
      <div className="flex h-12 shrink-0 items-center justify-between border-border-weak border-t">
        <a
          aria-label="Eclipse on GitHub"
          title="Eclipse on GitHub"
          className="grid size-8 place-items-center rounded-md hover:bg-secondary"
          href="https://github.com/prisma/eclipse"
          rel="noopener"
          target="_blank"
        >
          <svg aria-hidden className="size-4.5" fill="none" viewBox="0 0 17 17">
            <path
              clipRule="evenodd"
              d="M8.5.545c-4.42 0-8 3.58-8 8 0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38a8.013 8.013 0 0 0 5.45-7.59c0-4.42-3.58-8-8-8Z"
              fill="currentColor"
              fillRule="evenodd"
            />
          </svg>
        </a>
        <ThemeSwitcher
          className="rounded-full bg-secondary p-0.5 shadow-none [&>button]:rounded-full [&>button[data-pressed]]:shadow-sm"
          iconOnly
          onValueChange={setTheme}
          options={["light", "dark"]}
          value={theme === "dark" ? "dark" : "light"}
        />
      </div>
    </>
  );
};
export const DocsSidebar = ({
  children,
  tree,
}: {
  children: ReactNode;
  tree: Root;
}) => (
  <aside className="contents docs:flex docs:min-h-0 docs:flex-col docs:gap-5 docs:px-3 docs:pt-4">
    {children}
    <div className="hidden min-h-0 flex-1 flex-col docs:flex">
      <Navigation tree={tree} />
    </div>
  </aside>
);

export const MobileNavigation = ({ tree }: { tree: Root }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        aria-label="Browse documentation"
        className="grid size-8.5 place-items-center docs:hidden"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent
        className="w-[85%] max-w-[380px] gap-4 bg-sidebar p-4 sm:max-w-[380px]"
        side="left"
      >
        <SheetTitle>Documentation</SheetTitle>
        <Navigation tree={tree} />
      </SheetContent>
    </Sheet>
  );
};
