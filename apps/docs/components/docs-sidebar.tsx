import type { Node } from "fumadocs-core/page-tree";
import Link from "next/link";

import { source } from "@/lib/source";

const renderNode = (node: Node, key: string) => {
  if (node.type === "separator") {
    return (
      <li
        className="mt-4 mb-1 px-2 font-medium text-muted-foreground text-xs uppercase tracking-wider first:mt-0"
        key={key}
      >
        {node.name}
      </li>
    );
  }

  if (node.type === "folder") {
    return (
      <li className="mt-2 first:mt-0" key={key}>
        <div className="px-2 py-1 font-medium text-foreground text-xs">
          {node.name}
        </div>
        <ul>
          {node.children.map((child, idx) =>
            renderNode(child, `${key}-${idx}`)
          )}
        </ul>
      </li>
    );
  }

  return (
    <li key={key}>
      <Link
        className="block rounded-none px-2 py-1 text-muted-foreground text-xs transition-colors hover:bg-muted hover:text-foreground"
        href={node.url}
      >
        {node.name}
      </Link>
    </li>
  );
};

export const DocsSidebar = () => {
  const tree = source.getPageTree();

  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-border border-r px-4 py-6 md:block">
      <ul>
        {tree.children.map((node, idx) => renderNode(node, `root-${idx}`))}
      </ul>
    </aside>
  );
};
