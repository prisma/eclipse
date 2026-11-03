import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export type BannerVariant = "green" | "yellow" | "danger" | "brand";

export const bannerVariants = cva(
  "flex min-h-11 w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 py-1.5",
  {
    defaultVariants: {
      variant: "green",
    },
    variants: {
      variant: {
        brand: "bg-foreground text-background",
        danger: "bg-destructive text-destructive-foreground",
        green: "bg-primary text-primary-foreground",
        yellow: "bg-warning text-warning-foreground",
      },
    },
  }
);

export type BannerProps = ComponentProps<"div"> & {
  variant?: BannerVariant;
};

/** Full-width strip for page-level announcements. */
export function Banner({
  className,
  variant = "green",
  ...props
}: BannerProps) {
  return (
    <div
      className={cn(bannerVariants({ variant }), className)}
      data-slot="banner"
      data-variant={variant}
      {...props}
    />
  );
}
