"use client";

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "eclipse/components/ui/sheet";
import type { Node, Root } from "fumadocs-core/page-tree";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const sectionLabel =
  "mb-2 px-2 font-mono font-normal text-2xs text-muted-foreground uppercase";

const renderNode = (node: Node, key: string, pathname: string) => {
  if (node.type === "separator") {
    return (
      <li className={`${sectionLabel} mt-6 first:mt-0`} key={key}>
        {node.name}
      </li>
    );
  }

  if (node.type === "folder") {
    return (
      <li className="mt-6 first:mt-0" key={key}>
        <div className={sectionLabel}>{node.name}</div>
        <ul className="flex flex-col">
          {node.children.map((child, idx) =>
            renderNode(child, `${key}-${idx}`, pathname)
          )}
        </ul>
      </li>
    );
  }

  return (
    <li className="docs-nav-page" key={key}>
      <Link
        aria-current={node.url === pathname ? "page" : undefined}
        className="flex items-center truncate rounded-md border border-transparent px-2.5 py-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-medium aria-[current=page]:text-foreground"
        href={node.url}
      >
        {node.name}
      </Link>
    </li>
  );
};

const Navigation = ({ tree }: { tree: Root }) => {
  const pathname = usePathname();
  const list = useRef<HTMLElement>(null);
  useEffect(() => {
    list.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  return (
    <div className="docs-nav-edges relative min-h-0 flex-1">
      <nav
        ref={list}
        aria-label="Documentation"
        className="docs-scroll h-full scroll-py-4 overscroll-contain px-3 py-4 text-sm max-docs:text-[0.9375rem] max-docs:leading-normal"
      >
        <ul className="flex flex-col">
          {tree.children.map((node, idx) =>
            renderNode(node, `root-${idx}`, pathname)
          )}
        </ul>
      </nav>
    </div>
  );
};

export const DocsSidebar = ({ tree }: { tree: Root }) => (
  <aside className="hidden min-h-0 flex-col docs:flex">
    <Navigation tree={tree} />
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
        className="w-[85%] max-w-[380px] gap-0 bg-sidebar sm:max-w-[380px]"
        side="left"
      >
        <SheetTitle className="px-4 pt-4 pb-2 leading-7.5">
          Documentation
        </SheetTitle>
        <Navigation tree={tree} />
      </SheetContent>
    </Sheet>
  );
};
