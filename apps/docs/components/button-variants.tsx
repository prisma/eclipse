"use client";

import { Button } from "eclipse/components/ui/button";
import type { ButtonVariant } from "eclipse/components/ui/button";
import { Upload } from "lucide-react";
import { useState } from "react";

import { Preview } from "@/components/docs-components";

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
] as const;
const sizes = ["xs", "sm", "md"] as const;

export const ButtonVariants = () => {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [icon, setIcon] = useState(true);
  const layout = "flex flex-col items-center gap-5";
  const content = icon
    ? '\n        <Upload aria-hidden className="size-4" />\n        Upload\n      '
    : "Upload";
  const examples = sizes.map((size) => {
    const style = variant === "default" ? "" : ` variant="${variant}"`;
    const height = size === "md" ? "" : ` size="${size}"`;
    return `      <Button${style}${height}>${content}</Button>`;
  });
  const source = `import { Button } from "@/components/ui/button";
${icon ? 'import { Upload } from "lucide-react";\n' : ""}
export default function Example() {
  return (
    <div className="${layout}">
${examples.join("\n")}
    </div>
  );
}`;
  return (
    <>
      <div className="variant-controls flex flex-wrap items-center gap-2">
        <div
          aria-label="Button variant"
          className="flex flex-1 flex-wrap gap-0.5 rounded-lg bg-muted p-1"
          role="group"
        >
          {variants.map((v) => (
            <button
              aria-pressed={variant === v}
              className="flex-1 cursor-pointer rounded-md px-2 py-1 font-medium text-muted-foreground text-xs capitalize hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
              key={v}
              onClick={() => setVariant(v)}
              type="button"
            >
              {v}
            </button>
          ))}
        </div>
        <button
          aria-pressed={icon}
          type="button"
          className="flex cursor-pointer items-center gap-1.5 rounded-md bg-muted px-3 py-2 font-medium text-muted-foreground text-xs aria-pressed:bg-ring/10 aria-pressed:text-ring"
          onClick={() => setIcon(!icon)}
        >
          <Upload className="size-3.5" />
          Icon
        </button>
      </div>
      <Preview compact source={source}>
        <div className={layout}>
          {sizes.map((size) => (
            <Button key={size} size={size} variant={variant}>
              {icon && <Upload aria-hidden className="size-4" />}Upload
            </Button>
          ))}
        </div>
      </Preview>
    </>
  );
};
