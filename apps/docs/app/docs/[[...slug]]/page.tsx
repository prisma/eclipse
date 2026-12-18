import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";

import { ColorTokens } from "@/components/color-tokens";
import { docsComponents } from "@/components/docs-components";
import { Install } from "@/components/install";
import { PageIndex } from "@/components/page-index";
import { TypeRoles, TypeScale } from "@/components/type-roles";
import { source } from "@/lib/source";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export const generateStaticParams = () => source.generateParams();

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const page = source.getPage(slug);

  if (!page) {
    return {};
  }

  return {
    description: page.data.description,
    title: page.data.title,
  };
};

const DocsPage = async ({ params }: PageProps) => {
  const { slug } = await params;
  const page = source.getPage(slug);

  if (!page) {
    notFound();
  }

  const MDX = page.data.body;
  const component = slug?.[0] === "components" ? slug[1] : undefined;
  const headings = page.data.toc.filter(({ depth }) => depth === 2);
  return (
    <Fragment key={page.url}>
      <main className="docs-scroll docs-main min-w-0">
        <article className="docs-article bg-background">
          <header className="mb-5 flex flex-col gap-2" id="installation">
            <div className="flex items-center justify-between gap-3">
              <h1 className="font-bold text-3xl">{page.data.title}</h1>
              {component && (
                <a
                  className="inline-flex items-center gap-1 text-muted-foreground text-sm hover:text-foreground"
                  href={`https://github.com/prisma/eclipse/blob/main/packages/eclipse/src/components/ui/${component}.tsx`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Source <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
            {page.data.description && (
              <p className="text-pretty text-base text-muted-foreground">
                {page.data.description}
              </p>
            )}
          </header>
          <div
            className="prose-eclipse flex min-w-0 flex-col gap-4"
            data-component={component}
          >
            <MDX
              components={{
                ...docsComponents,
                ColorTokens,
                Install,
                TypeRoles,
                TypeScale,
              }}
            />
          </div>
        </article>
      </main>
      <PageIndex
        headings={
          component
            ? [{ title: "Installation", url: "#installation" }, ...headings]
            : headings
        }
      />
    </Fragment>
  );
};

export default DocsPage;
