import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/lib/utils";

export type SwitchProps = SwitchPrimitive.Root.Props & {
  size?: "sm" | "md";
};

function Switch({ className, size = "md", ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "group/switch inline-flex h-5.5 w-9.5 shrink-0 cursor-pointer items-center rounded-full border border-input bg-secondary p-0.75 outline-none transition-colors duration-150 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-primary data-[size=sm]:h-4.5 data-[size=sm]:w-8 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
        className
      )}
      data-size={size}
      data-slot="switch"
      {...props}
    >
      <SwitchPrimitive.Thumb
        className="pointer-events-none block size-3.5 rounded-full bg-primary-foreground shadow-sm transition-transform duration-180 ease-out data-checked:translate-x-4 group-data-[size=sm]/switch:size-2.5 group-data-[size=sm]/switch:data-checked:translate-x-3.5 motion-reduce:transition-none"
        data-slot="switch-thumb"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
