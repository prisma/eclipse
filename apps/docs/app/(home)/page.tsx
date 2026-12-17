import { Button } from "eclipse/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { EclipsePhases } from "@/components/eclipse-phases";
import { HomeShowcase } from "@/components/home-showcase";

const HomePage = () => (
  <div className="flex flex-col gap-16 px-4 pt-28 pb-6 md:px-6">
    <EclipsePhases />
    <section className="home-intro mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
      <h1 className="text-balance font-semibold text-3xl tracking-tight">
        Prisma’s design system
      </h1>
      <p className="text-pretty text-lg text-muted-foreground">
        Build React interfaces with Eclipse. Use the shadcn CLI to copy
        components into your app and customize them.
      </p>
      <div className="grid grid-cols-2 items-center gap-2">
        <Button
          className="justify-self-end"
          nativeButton={false}
          render={
            <Link href="/docs">
              Get started <ArrowRight aria-hidden />
            </Link>
          }
        />
        <Button
          nativeButton={false}
          render={<Link href="/docs/components/button">View components</Link>}
          variant="secondary"
        />
      </div>
    </section>
    <HomeShowcase />
  </div>
);

export default HomePage;
