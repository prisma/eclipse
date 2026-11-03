import { TrendingDown, TrendingUp } from "lucide-react";

import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface PercentageIndicatorProps {
  percentageChange: number | null | undefined;
  /** Explains what the change compares; shown on hover. */
  tooltip?: string;
}

/** Trend badge: green and up for growth, red and down for decline. */
export function PercentageIndicator({
  percentageChange,
  tooltip,
}: PercentageIndicatorProps) {
  if (percentageChange === null || percentageChange === undefined) {
    return null;
  }

  const isPositive = percentageChange >= 0;
  const Icon = isPositive ? TrendingUp : TrendingDown;
  const indicator = (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 font-medium text-xs",
        isPositive
          ? "bg-success/10 text-success"
          : "bg-destructive/10 text-destructive",
        tooltip && "cursor-help"
      )}
      data-slot="percentage-indicator"
    >
      <Icon aria-hidden className="size-3" />
      {Math.abs(percentageChange).toFixed(1)}%
    </span>
  );

  if (tooltip) {
    return (
      <Tooltip label={tooltip} multiline>
        {indicator}
      </Tooltip>
    );
  }

  return indicator;
}
