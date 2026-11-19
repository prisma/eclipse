import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ColorTokens } from "@/components/color-tokens";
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

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-6">
      <header className="flex flex-col gap-2 border-border border-b pb-6">
        <h1 className="text-3xl font-semibold">{page.data.title}</h1>
        {page.data.description ? (
          <p className="text-muted-foreground">{page.data.description}</p>
        ) : null}
      </header>
      <div className="prose-eclipse flex flex-col gap-4">
        <MDX components={{ ColorTokens, Install, Preview, TypeRoles }} />
      </div>
    </article>
  );
};

export default DocsPage;
