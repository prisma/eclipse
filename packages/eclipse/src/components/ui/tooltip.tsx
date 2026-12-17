import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { ReactElement, ReactNode } from "react";

import { PortalRoot } from "@/components/ui/portal";
import { cn } from "@/lib/utils";

type TooltipSide = "top" | "right" | "bottom" | "left";

export type TooltipPosition =
  | TooltipSide
  | `${TooltipSide}-start`
  | `${TooltipSide}-end`;

interface TooltipCommonProps {
  label?: ReactNode;
  disabled?: boolean;
  position?: TooltipPosition;
  /** Gap between the trigger and the tooltip, in px. */
  offset?: number;
  /** Maximum width of the tooltip. */
  maw?: number | string;
  multiline?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  /** Hover delay before the tooltip opens, in ms. */
  openDelay?: number;
  className?: string;
  onOpenChange?: (open: boolean) => void;
}

export type TooltipProps = TooltipCommonProps &
  (
    | {
        /** Wraps `children` in an inline span that receives the trigger props. */
        wrapTrigger?: true;
        children: ReactNode;
      }
    | {
        /** Passes the trigger props to `children`, which must accept a ref and props. */
        wrapTrigger: false;
        children: ReactElement;
      }
  );

export function Tooltip({
  children,
  label,
  disabled = false,
  position = "top",
  offset = 5,
  maw,
  multiline = false,
  open,
  defaultOpen,
  openDelay = 300,
  wrapTrigger = true,
  className,
  onOpenChange,
}: TooltipProps) {
  if (disabled || !label) {
    return <>{children}</>;
  }

  const [side, align = "center"] = position.split("-") as [
    TooltipSide,
    "start" | "end" | undefined,
  ];

  return (
    <TooltipPrimitive.Root
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      open={open}
    >
      <TooltipPrimitive.Trigger
        data-slot="tooltip-trigger"
        delay={openDelay}
        render={
          wrapTrigger ? (
            <span className="inline-flex w-fit">{children}</span>
          ) : (
            (children as ReactElement)
          )
        }
      />
      <TooltipPrimitive.Portal render={<PortalRoot />}>
        <TooltipPrimitive.Positioner
          align={align}
          className="z-50"
          side={side}
          sideOffset={offset}
        >
          <TooltipPrimitive.Popup
            className={cn(
              "flex min-h-8 items-center rounded-md border border-border bg-canvas px-3 py-1.5 text-foreground text-sm shadow-md",
              multiline
                ? "h-auto max-w-xs whitespace-normal text-left"
                : "max-w-72 whitespace-nowrap",
              className
            )}
            data-slot="tooltip"
            style={maw ? { maxWidth: maw } : undefined}
          >
            {label}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
