import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";

import { cn } from "@/lib/utils";

type ToggleGroupProps = ToggleGroupPrimitive.Props & {
  /** `outline` drops the filled, raised container for a flat one with a visible border. */
  variant?: "default" | "outline";
  size?: "default" | "sm";
};

function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive
      className={cn(
        "group/toggle-group flex w-fit items-center rounded-lg border border-border/70 bg-muted/40 p-1 shadow-sm data-[orientation=vertical]:flex-col data-[variant=outline]:border-input data-[variant=outline]:bg-transparent data-[variant=outline]:shadow-none",
        className
      )}
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      {...props}
    />
  );
}

function ToggleGroupItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      className={cn(
        "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 group-data-[size=sm]/toggle-group:h-6 group-data-[size=sm]/toggle-group:px-3 group-data-[size=sm]/toggle-group:text-xs font-medium text-muted-foreground text-sm outline-none transition-colors hover:bg-background/80 hover:text-foreground focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:pointer-events-none data-pressed:bg-accent data-pressed:text-accent-foreground data-pressed:shadow-sm data-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      data-slot="toggle-group-item"
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
