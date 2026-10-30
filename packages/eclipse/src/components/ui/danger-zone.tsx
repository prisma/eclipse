import { ShieldAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DangerZoneItem {
  title: ReactNode;
  description: ReactNode;
  /** Opens a confirmation; never performs the dangerous action directly. */
  action: ReactNode;
}

export type DangerZoneProps = ComponentProps<"section"> & {
  items: DangerZoneItem[];
  label?: ReactNode;
};

/** Groups irreversible actions, such as delete or transfer, under a red outline. */
export function DangerZone({
  items,
  label = "Danger zone",
  className,
  ...props
}: DangerZoneProps) {
  return (
    <section
      className={cn("flex flex-col gap-3", className)}
      data-slot="danger-zone"
      {...props}
    >
      <header className="flex items-center gap-2">
        <ShieldAlert aria-hidden className="size-3.5 text-destructive" />
        <span className="inline-flex min-w-0 items-center gap-2 font-mono font-normal text-2xs text-destructive uppercase tracking-loose">
          {label}
        </span>
      </header>
      <div className="overflow-hidden rounded-lg border border-destructive/35 bg-card">
        <div className="divide-y divide-border/70">
          {items.map((item, index) => (
            <div
              className="flex items-center justify-between gap-6 px-5 py-4 max-sm:flex-col max-sm:items-stretch"
              key={index}
            >
              <div className="flex max-w-prose flex-col gap-1">
                <span className="font-medium text-foreground text-sm">
                  {item.title}
                </span>
                <span className="text-muted-foreground text-xs leading-5">
                  {item.description}
                </span>
              </div>
              <div className="shrink-0">{item.action}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
