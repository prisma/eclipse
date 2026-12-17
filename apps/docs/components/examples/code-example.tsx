import { TabbedCodeBlock } from "eclipse/components/ui/code";

export const greeting = `function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("world"));`;

export const TabbedCodeBlockExample = () => (
  <TabbedCodeBlock
    files={[
      {
        code: `import { Button } from "@/components/ui/button";

export function UploadButton() {
  return (
    <Button variant="outline" size="sm">
      Upload file
    </Button>
  );
}`,
        label: "Upload.tsx",
        language: "tsx",
      },
      {
        code: `-- Recent uploads
SELECT id, name, created_at
FROM files
WHERE status = 'ready'
ORDER BY created_at DESC
LIMIT 10;`,
        label: "Query.sql",
        language: "sql",
      },
      {
        code: `# Add the button to your project
npx shadcn@latest add @eclipse/button

export APP_ENV="development"
pnpm dev`,
        label: "Setup.sh",
        language: "sh",
      },
    ]}
  />
);
