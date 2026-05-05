import { Button } from "eclipse/components/ui/button";
import Link from "next/link";

const HomePage = () => (
  <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-24">
    <h1 className="text-4xl tracking-tight">Eclipse</h1>
    <p className="text-muted-foreground">
      A shadcn-based design system built on Base UI with the lyra preset.
    </p>
    <div className="flex items-center gap-2">
      <Button
        nativeButton={false}
        render={<Link href="/docs">Read the docs</Link>}
      />
      <Button
        nativeButton={false}
        render={
          <a
            href="https://github.com/prisma/eclipse"
            rel="noopener"
            target="_blank"
          >
            GitHub
          </a>
        }
        variant="outline"
      />
    </div>
  </section>
);

export default HomePage;
