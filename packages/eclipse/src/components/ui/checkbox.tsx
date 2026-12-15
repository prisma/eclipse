"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root>;

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      {...props}
      className={(state) =>
        cn(
          "peer inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-input text-primary-foreground shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20",
          typeof className === "function" ? className(state) : className
        )
      }
      data-slot="checkbox"
    >
      <CheckboxPrimitive.Indicator className="group flex">
        <CheckIcon
          aria-hidden
          className="size-3.5 group-data-indeterminate:hidden"
        />
        <MinusIcon
          aria-hidden
          className="hidden size-3.5 group-data-indeterminate:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
