import Link from "next/link";

const components = [
  { name: "Button", href: "/button", description: "Clickable button with multiple variants and sizes" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-2 text-3xl font-bold">Eclipse UI</h1>
      <p className="mb-8 text-muted-foreground">Component showcase</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {components.map((component) => (
          <Link
            key={component.name}
            href={component.href}
            className="rounded-xl border p-6 transition-colors hover:bg-accent"
          >
            <h2 className="mb-1 text-lg font-semibold">{component.name}</h2>
            <p className="text-sm text-muted-foreground">{component.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
