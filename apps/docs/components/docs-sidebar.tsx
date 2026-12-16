"use client";

import type { Node, Root } from "fumadocs-core/page-tree";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Ref, UIEventHandler } from "react";

const renderNode = (node: Node, key: string, pathname: string) => {
  if (node.type === "separator") {
    return (
      <li
        className="mt-7 mb-2 px-2 font-mono text-2xs text-muted-foreground uppercase first:mt-0"
        key={key}
      >
        {node.name}
      </li>
    );
  }

  if (node.type === "folder") {
    return (
      <li className="mt-7 first:mt-0" key={key}>
        <div className="mb-2 px-2 font-mono text-2xs text-muted-foreground uppercase">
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
        className="flex min-h-7.5 items-center truncate rounded-md px-2.5 py-1 text-muted-foreground text-sm transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-medium aria-[current=page]:text-foreground"
        href={node.url}
      >
        {node.name}
      </Link>
    </li>
  );
};

export const DocsSidebar = ({
  tree,
  reflected = false,
  ref,
  onScroll,
}: {
  tree: Root;
  reflected?: boolean;
  ref: Ref<HTMLElement>;
  onScroll: UIEventHandler<HTMLElement>;
}) => {
  const pathname = usePathname();

  return (
    <aside
      className={`row-start-2 hidden min-h-0 flex-col px-3 py-4 md:flex ${reflected ? "dark reflected col-start-3 text-right text-foreground" : ""}`}
    >
      <nav
        ref={ref}
        onScroll={onScroll}
        aria-label={reflected ? "Dark documentation" : "Documentation"}
        className="min-h-0 flex-1 overflow-y-auto"
      >
        <ul className="grid gap-0.75">
          {tree.children.map((node, idx) =>
            renderNode(node, `root-${idx}`, pathname)
          )}
        </ul>
      </nav>
      <div className="pt-4">
        <a
          className="flex items-center gap-2 rounded-md bg-card px-2.5 py-2 text-foreground text-sm shadow-hairline"
          href="https://github.com/prisma/eclipse"
          rel="noopener"
          target="_blank"
        >
          <svg aria-hidden className="size-4" fill="none" viewBox="0 0 17 17">
            <path
              clipRule="evenodd"
              d="M8.5.545c-4.42 0-8 3.58-8 8 0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38a8.013 8.013 0 0 0 5.45-7.59c0-4.42-3.58-8-8-8Z"
              fill="currentColor"
              fillRule="evenodd"
            />
          </svg>
          <span className="flex-1">GitHub</span>
          <ExternalLink className="size-3 text-muted-foreground" />
        </a>
      </div>
    </aside>
  );
};
