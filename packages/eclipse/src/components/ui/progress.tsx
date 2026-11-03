import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import { cn } from "@/lib/utils";

/** Progress bar. Set its height with `className`; a `null` value is indeterminate. */
export function Progress({
  className,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      className={cn("h-2 w-full", className)}
      data-slot="progress"
      {...props}
    >
      <ProgressPrimitive.Track
        className="relative block size-full overflow-hidden rounded-full bg-muted"
        data-slot="progress-track"
      >
        <ProgressPrimitive.Indicator
          className="block bg-primary transition-[width] duration-300 data-indeterminate:h-full data-indeterminate:w-1/3 data-indeterminate:animate-pulse"
          data-slot="progress-indicator"
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}
