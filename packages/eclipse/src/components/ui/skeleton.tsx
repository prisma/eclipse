import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Pulsing placeholder. Size and shape it with `className`. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-sm bg-accent", className)}
      data-slot="skeleton"
      {...props}
    />
  );
}
