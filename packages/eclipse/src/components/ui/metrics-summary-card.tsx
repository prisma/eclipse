import { CircleAlert, LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { PercentageIndicator } from "@/components/ui/percentage-indicator";
import { Separator } from "@/components/ui/separator";
import { Tooltip } from "@/components/ui/tooltip";

export interface GroupingLabel {
  id: string;
  displayName: string;
  color: string;
}

export interface MetricsSummaryGrouping {
  label: GroupingLabel;
  value: number;
  percentage: number;
}

export interface PercentageChangeInfo {
  value: number;
  comparisonDescription: string;
}

export interface MetricsSummaryData {
  total: number;
  /** Shown as "of X" after the total. `hardLimit` wins over `included`. */
  limit?: {
    included?: number;
    hardLimit?: number;
  };
  percentageChange?: PercentageChangeInfo;
  topGroupings: MetricsSummaryGrouping[];
}

export interface MetricsSummaryCardProps {
  title: string;
  data: MetricsSummaryData;
  /** Formats the total, the limit and each grouping. Default: `toLocaleString`. */
  formatValue?: (value: number) => string;
}

export interface MetricsSummaryCardLoadingProps {
  title: string;
  height?: number;
}

export interface MetricsSummaryCardErrorProps {
  title: string;
}

function Header({
  title,
  trend,
  children,
}: {
  title: string;
  trend?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <div className="flex flex-col gap-2 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xs text-muted-foreground uppercase tracking-loose">
            {title}
          </span>
          {trend}
        </div>
        {children}
      </div>
      <Separator />
    </>
  );
}

function clampPercentage(percentage: number) {
  return Number.isFinite(percentage)
    ? Math.max(0, Math.min(100, percentage))
    : 0;
}

function defaultFormatValue(value: number) {
  return value.toLocaleString();
}

/** Loading state for `MetricsSummaryCard`. */
export function MetricsSummaryCardLoading({
  title,
  height = 280,
}: MetricsSummaryCardLoadingProps) {
  return (
    <Card className="p-4">
      <Header title={title} />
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

/** Error state for `MetricsSummaryCard`. */
export function MetricsSummaryCardError({
  title,
}: MetricsSummaryCardErrorProps) {
  return (
    <Card className="min-h-full p-4">
      <Header title={title} />
      <div className="flex items-center justify-center gap-3 py-12">
        <CircleAlert aria-hidden className="size-4 text-muted-foreground" />
        <p className="text-muted-foreground text-sm">
          An error occurred while loading the data.
        </p>
      </div>
    </Card>
  );
}

/** A total with a distribution bar and a ranked list of its largest parts. */
export function MetricsSummaryCard({
  title,
  data,
  formatValue = defaultFormatValue,
}: MetricsSummaryCardProps) {
  const limitValue = data.limit?.hardLimit ?? data.limit?.included;
  const distribution = data.topGroupings.length
    ? data.topGroupings
        .map(
          (item) => `${item.label.displayName} ${item.percentage.toFixed(1)}%`
        )
        .join(", ")
    : "No data";

  return (
    <Card className="p-4" data-slot="metrics-summary-card">
      <Header
        title={title}
        trend={
          <PercentageIndicator
            percentageChange={data.percentageChange?.value}
            tooltip={data.percentageChange?.comparisonDescription}
          />
        }
      >
        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-3xl">
            {formatValue(data.total)}
          </span>
          {limitValue ? (
            <span className="text-muted-foreground text-sm">
              of {formatValue(limitValue)}
            </span>
          ) : null}
        </div>
      </Header>
      <div className="flex flex-col gap-3 pt-4">
        <div
          aria-label={`${title} distribution: ${distribution}`}
          className="flex h-3 overflow-hidden rounded-sm bg-muted"
          role="img"
        >
          {data.topGroupings.map((item) => (
            <Tooltip
              key={item.label.id}
              label={item.label.displayName}
              position="top"
              wrapTrigger={false}
            >
              <span
                className="h-full shrink-0"
                style={{
                  backgroundColor: item.label.color,
                  width: `${clampPercentage(item.percentage)}%`,
                }}
              />
            </Tooltip>
          ))}
        </div>
        {data.topGroupings.map((item) => (
          <div
            className="flex items-center justify-between gap-2"
            key={item.label.id}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: item.label.color }}
              />
              <p className="truncate text-sm">{item.label.displayName}</p>
            </div>
            <p className="shrink-0 text-muted-foreground text-sm">
              {formatValue(item.value)}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
