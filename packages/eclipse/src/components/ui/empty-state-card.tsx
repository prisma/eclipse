import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type EmptyStateCardProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  description: ReactNode;
  icon: ReactNode;
  actionButton?: ReactNode;
};

/** Dashed placeholder for a section that has nothing to show yet. */
export function EmptyStateCard({
  title,
  description,
  icon,
  actionButton,
  className,
  ...props
}: EmptyStateCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-6 rounded-md border border-border border-dashed p-24",
        className
      )}
      data-slot="empty-state-card"
      {...props}
    >
      <span className="inline-flex size-10 items-center justify-center rounded-md bg-background text-primary">
        {icon}
      </span>
      <div className="flex flex-col items-center gap-2">
        <h3 className="m-0 font-medium text-base text-foreground">{title}</h3>
        <p className="m-0 text-muted-foreground text-sm">{description}</p>
        {actionButton}
      </div>
    </div>
  );
}
