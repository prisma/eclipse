import type { ReactNode } from "react";

import { DocsSearch } from "@/components/docs-search";
import { DocsShell } from "@/components/docs-shell";
import { source } from "@/lib/source";

const DocsLayout = ({ children }: { children: ReactNode }) => (
  <DocsShell
    search={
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
    }
    tree={source.getPageTree()}
  >
    {children}
  </DocsShell>
);

export default DocsLayout;
