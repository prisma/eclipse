import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- callers associate the control through htmlFor or nesting
    <label
      className={cn(
        "flex select-none items-center gap-2 font-medium text-sm leading-none in-data-[disabled=true]:pointer-events-none in-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50",
        className
      )}
      data-slot="label"
      {...props}
    />
  );
}
