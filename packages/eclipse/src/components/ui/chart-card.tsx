import { CircleAlert, LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { PercentageIndicator } from "@/components/ui/percentage-indicator";
import { Separator } from "@/components/ui/separator";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const DEFAULT_HEIGHT = 385;

export type ChartCardProps = {
  children?: ReactNode;
  name?: string;
  value?: number | string;
  valueHelper?: string;
  /** Unit shown right after the value, for example `ms` or `KiB`. */
  valueUnit?: string;
  showDivider?: boolean;
  loading?: boolean;
  error?: boolean;
  /** Height of the loading placeholder. */
  height?: number;
  headerVariant?: "default" | "graph";
  /** Percentage change shown next to the name. */
  percentageChange?: number | null;
  /** Explains the percentage change; shown on hover. */
  percentageChangeTooltip?: string;
  /** Help text shown on hover over the name. */
  tooltip?: string;
} & (
  | { error: true }
  | { loading: true }
  | {
      loading?: false;
      error?: false;
      name: string;
    }
);

const cardClass = "overflow-hidden p-0";

function ValueUnit({ children }: { children: ReactNode }) {
  return <span className="text-muted-foreground text-sm">{children}</span>;
}

function Value({ value, unit }: { value?: number | string; unit?: string }) {
  return (
    <div className="flex items-baseline gap-1">
      <span className="font-semibold text-xl">{value ?? ""}</span>
      {unit ? <ValueUnit>{unit}</ValueUnit> : null}
    </div>
  );
}

function NameLabel({ name, tooltip }: { name?: string; tooltip?: string }) {
  const text = (
    <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
      {name}
    </span>
  );
  if (!tooltip) {
    return text;
  }

  return (
    <Tooltip label={tooltip} multiline wrapTrigger={false}>
      <button
        className="cursor-help rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        type="button"
      >
        {text}
      </button>
    </Tooltip>
  );
}

function ErrorCard() {
  return (
    <Card className={cn(cardClass, "min-h-full justify-center p-4")}>
      <div className="flex h-full items-center justify-center gap-3">
        <CircleAlert aria-hidden className="size-4 text-muted-foreground" />
        <p className="text-muted-foreground text-sm">An error occurred.</p>
      </div>
    </Card>
  );
}

function LoadingCard({ height }: { height: number }) {
  return (
    <Card className={cn(cardClass, "p-6")}>
      <div
        className="flex items-center justify-center gap-3"
        style={{ height }}
      >
        <LoaderCircle
          aria-hidden
          className="size-5 animate-spin text-muted-foreground"
        />
        <p className="text-base text-muted-foreground">Waiting for data</p>
      </div>
    </Card>
  );
}

/**
 * Card around a chart with a name, a headline value and an optional trend.
 * Without children it renders as a metric tile.
 */
export function ChartCard({
  children,
  name,
  value,
  valueHelper,
  valueUnit,
  loading,
  error,
  showDivider = false,
  height = DEFAULT_HEIGHT,
  headerVariant = "default",
  percentageChange,
  percentageChangeTooltip,
  tooltip,
}: ChartCardProps) {
  if (error) {
    return <ErrorCard />;
  }

  if (loading) {
    return <LoadingCard height={height} />;
  }

  const isMetricOnly = !children;
  const nameLabel = <NameLabel name={name} tooltip={tooltip} />;
  const trend = (
    <PercentageIndicator
      percentageChange={percentageChange}
      tooltip={percentageChangeTooltip}
    />
  );

  return (
    <Card className={cardClass} data-slot="chart-card">
      <div className={cn("px-4 pt-4", isMetricOnly && "py-6")}>
        {!isMetricOnly && headerVariant === "graph" ? (
          <div className="flex min-w-0 flex-wrap items-baseline gap-2">
            <Value unit={valueUnit ?? valueHelper} value={value} />
            {nameLabel}
            {trend}
          </div>
        ) : (
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
              {isMetricOnly ? <Value unit={valueUnit} value={value} /> : null}
              <div className="flex flex-wrap items-center gap-2">
                {nameLabel}
                {!isMetricOnly && valueHelper ? (
                  <span className="text-xs text-muted-foreground tracking-widest">
                    {valueHelper}
                  </span>
                ) : null}
                {trend}
              </div>
            </div>
            {isMetricOnly ? null : (
              <div className="min-w-max">
                <Value unit={valueUnit} value={value} />
              </div>
            )}
          </div>
        )}
        {showDivider ? <Separator className="mt-4" /> : null}
      </div>
      {children ? <div className="p-4">{children}</div> : null}
    </Card>
  );
}
