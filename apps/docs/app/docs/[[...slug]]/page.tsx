import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ColorTokens } from "@/components/color-tokens";
import { DocsPages } from "@/components/docs-shell";
import { EclipsePhases } from "@/components/eclipse-phases";
import { Install } from "@/components/install";
import { Preview } from "@/components/preview";
import { TypeRoles } from "@/components/type-roles";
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
  const section = slug?.[0] === "components" ? "Components" : "Getting started";

  return (
    <DocsPages>
      <article className="relative mx-auto flex w-full max-w-[820px] flex-col gap-8 px-6 pt-11 pb-8">
        <EclipsePhases />
        <header className="flex flex-col gap-2 border-border border-b pb-6">
          <div className="font-mono text-2xs text-muted-foreground uppercase tracking-loose">
            {section}
          </div>
          <h1 className="font-semibold text-2xl">{page.data.title}</h1>
          {page.data.description ? (
            <p className="max-w-[620px] text-pretty text-muted-foreground text-base">
              {page.data.description}
            </p>
          ) : null}
        </header>
        <div className="prose-eclipse flex flex-col gap-4">
          <MDX components={{ ColorTokens, Install, Preview, TypeRoles }} />
        </div>
      </article>
    </DocsPages>
  );
};

export default DocsPage;
