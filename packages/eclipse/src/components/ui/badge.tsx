"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "destructive"
  | "success"
  | "warning"
  | "info"
  | "ghost"
  | "link";

export type BadgeSize = "xs" | "sm" | "md" | "lg";

/** Status shorthand from the previous design system; each tone is a variant. */
export type BadgeTone = "live" | "neutral" | "new" | "warning" | "danger";

const toneVariants: Record<BadgeTone, BadgeVariant> = {
  danger: "destructive",
  live: "success",
  neutral: "secondary",
  new: "default",
  warning: "warning",
};

export const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-md border border-transparent align-middle font-medium font-mono uppercase tracking-[0.04em] [&_svg]:pointer-events-none [&_svg]:size-3",
  {
    defaultVariants: {
      size: "md",
      variant: "default",
    },
    variants: {
      size: {
        lg: "gap-1.5 px-2.75 py-0.75 text-sm leading-none",
        md: "gap-1.25 px-2 py-0.5 text-xs leading-none",
        sm: "gap-1 px-1.5 py-px text-[10px] leading-none",
        xs: "gap-1 px-1.5 py-px text-[10px] leading-none",
      },
      variant: {
        default: "bg-chart-1/10 text-chart-1",
        destructive: "bg-destructive/15 text-destructive",
        ghost: "bg-transparent text-foreground",
        info: "bg-info/15 text-info",
        link: "bg-transparent text-primary underline underline-offset-4",
        outline: "border-border bg-transparent text-foreground",
        secondary: "bg-muted text-muted-foreground",
        success: "bg-success/15 text-success",
        warning: "bg-warning/15 text-warning",
      },
    },
  }
);

const dotSizeClasses: Record<BadgeSize, string> = {
  lg: "size-1.75",
  md: "size-1.5",
  sm: "size-1.25",
  xs: "size-1.25",
};

export type BadgeProps = useRender.ComponentProps<"span"> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /**
   * Status shorthand that sets `variant`, and shows the dot for `live`. Prefer
   * `variant`; it exists so migrated call sites keep their status values.
   */
  tone?: BadgeTone;
  /** Shows a status dot before the label, for example on a live status. */
  dot?: boolean;
};

/**
 * Short uppercase status label. Render it as a link with
 * `render={<a href="…" />}`.
 */
export function Badge({
  tone,
  variant = tone ? toneVariants[tone] : "default",
  size = "md",
  dot = tone === "live",
  className,
  children,
  render,
  ...props
}: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        children: (
          <>
            {dot ? (
              <span
                aria-hidden
                className={cn(
                  "flex-none rounded-full bg-current",
                  dotSizeClasses[size]
                )}
              />
            ) : null}
            {/* Mono caps sit high; nudge them onto the optical center. */}
            <span className="inline-flex translate-y-[0.06em] items-center gap-[inherit]">
              {children}
            </span>
          </>
        ),
        className: cn(badgeVariants({ size, variant }), className),
      },
      props
    ),
    render,
    state: { size, slot: "badge", variant },
  });
}
