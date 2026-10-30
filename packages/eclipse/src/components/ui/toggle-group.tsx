import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";

import { cn } from "@/lib/utils";

function ToggleGroup({ className, ...props }: ToggleGroupPrimitive.Props) {
  return (
    <ToggleGroupPrimitive
      className={cn(
        "flex w-fit items-center rounded-lg border border-border/70 bg-muted/40 p-1 shadow-sm data-[orientation=vertical]:flex-col",
        className
      )}
      data-slot="toggle-group"
      {...props}
    />
  );
}

function ToggleGroupItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      className={cn(
        "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 font-medium text-muted-foreground text-sm outline-none transition-colors hover:bg-background/80 hover:text-foreground focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:pointer-events-none data-pressed:bg-accent data-pressed:text-accent-foreground data-pressed:shadow-sm data-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      data-slot="toggle-group-item"
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
