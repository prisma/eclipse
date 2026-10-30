"use client";

import { useId } from "react";
import type { ComponentProps } from "react";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export type TextareaWithCounterProps = ComponentProps<typeof Textarea> & {
  value: string;
};

/** Textarea that shows how many of `maxLength` characters are used. */
function TextareaWithCounter({
  value,
  maxLength = 240,
  className,
  "aria-describedby": describedBy,
  ...props
}: TextareaWithCounterProps) {
  const counterId = useId();

  return (
    <div className="relative" data-slot="textarea-with-counter">
      <Textarea
        {...props}
        aria-describedby={
          describedBy ? `${describedBy} ${counterId}` : counterId
        }
        className={cn("pb-8", className)}
        maxLength={maxLength}
        value={value}
      />
      <span
        className="pointer-events-none absolute right-3 bottom-2 rounded-sm bg-muted px-2 py-1 text-muted-foreground text-xs"
        id={counterId}
      >
        {value.length} / {maxLength}
      </span>
    </div>
  );
}

export { TextareaWithCounter };
