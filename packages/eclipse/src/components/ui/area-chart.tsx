"use client";

import { curveCatmullRom } from "@visx/curve";
import { Gauge } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import { Area } from "@/components/charts/area";
import { Grid } from "@/components/charts/grid";
import { Line } from "@/components/charts/line";
import { LineChart as ChartRoot } from "@/components/charts/line-chart";
import { ChartTooltip } from "@/components/charts/tooltip/chart-tooltip";
import { XAxis } from "@/components/charts/x-axis";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/ui/chart-card";

export type ChartData = Record<string, string | number | null>;

export interface ChartSeries {
  /** Key of the series in each data row. */
  name: string;
  color?: string;
  label?: string;
}

export interface LegendGroup {
  id: string;
  label: string;
  /** Series names that belong to the group. */
  keys: string[];
}

export interface GroupedLegendConfig {
  enabled: boolean;
  groups: LegendGroup[];
}

interface ChartLimit {
  /** Soft reference line in the muted color. */
  included?: number;
  /** Hard reference line in the destructive color. */
  hardLimit?: number;
}

export interface AreaChartCardProps {
  name: string;
  /** Rows keyed by series name, plus a `timestamp` for the x axis. */
  data: ChartData[];
  series: ChartSeries[];
  /** Headline value. When it is missing the card shows the empty state. */
  value?: number;
  groupedLegend?: GroupedLegendConfig;
  /** Draws reference lines and adds "of X" after the value. */
  limit?: ChartLimit;
  /** Percentage change shown next to the name. */
  percentageChange?: number;
  /** Explains the percentage change; shown on hover. */
  percentageChangeTooltip?: string;
  /** Formats the value, the limit and tooltip values. Default: `toLocaleString`. */
  formatValue?: (value: number) => string;
  emptyState?: { title: string; description: string };
  height?: number;
}

const DEFAULT_HEIGHT = 385;
const GROUPED_LEGEND_HEIGHT = 50;
const chartCurve = curveCatmullRom.alpha(0.5);
const legendButtonClass = "h-9 px-2";

function seriesColor(color: string | undefined, index: number) {
  return color ?? `var(--chart-${(index % 5) + 1})`;
}

function defaultFormatValue(value: number) {
  return value.toLocaleString();
}

function limitValueLabel(
  limit: ChartLimit | undefined,
  formatValue: (value: number) => string
) {
  const limitValue = limit?.hardLimit ?? limit?.included;
  return limitValue === undefined ? undefined : `of ${formatValue(limitValue)}`;
}

function referenceLineValues(limit: ChartLimit | undefined) {
  return [limit?.included, limit?.hardLimit].filter(
    (value): value is number => value !== undefined
  );
}

/** Repeats each series' last known value across gaps so lines stay continuous. */
function fillForward(data: ChartData[], series: ChartSeries[]) {
  const latest = new Map<string, number>();

  return data.map((row) => {
    const copy: ChartData = { ...row };
    for (const item of series) {
      const value = row[item.name];
      if (typeof value === "number") {
        latest.set(item.name, value);
        continue;
      }

      const previous = latest.get(item.name);
      if (previous !== undefined) {
        copy[item.name] = previous;
      }
    }
    return copy;
  });
}

function useGroupedLegend(config: GroupedLegendConfig | undefined) {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [pinnedGroup, setPinnedGroup] = useState<string | null>(null);

  const onHover = useCallback(
    (group: string | null) => {
      if (!pinnedGroup) {
        setHoveredGroup(group);
      }
    },
    [pinnedGroup]
  );

  const onToggle = useCallback((group: string) => {
    setPinnedGroup((previous) => (previous === group ? null : group));
  }, []);

  return {
    activeGroup: pinnedGroup ?? hoveredGroup,
    isEnabled: Boolean(config?.enabled && config.groups.length > 0),
    onHover,
    onToggle,
  };
}

function LegendDot({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="size-3 rounded-full"
      style={{ background: color }}
    />
  );
}

function GroupedLegend({
  config,
  series,
  activeGroup,
  onHover,
  onToggle,
}: {
  config: GroupedLegendConfig;
  series: ChartSeries[];
  activeGroup: string | null;
  onHover: (group: string | null) => void;
  onToggle: (group: string) => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      {config.groups.map((group) => {
        const index = series.findIndex((item) =>
          group.keys.includes(item.name)
        );
        const isActive = activeGroup === group.id;
        return (
          <Button
            aria-pressed={isActive}
            className={legendButtonClass}
            key={group.id}
            onBlur={() => onHover(null)}
            onClick={() => onToggle(group.id)}
            onFocus={() => onHover(group.id)}
            onMouseEnter={() => onHover(group.id)}
            onMouseLeave={() => onHover(null)}
            title={`Toggle ${group.label}`}
            variant={isActive ? "secondary" : "ghost"}
          >
            <LegendDot
              color={seriesColor(series[index]?.color, Math.max(index, 0))}
            />
            {group.label}
          </Button>
        );
      })}
    </div>
  );
}

function SeriesLegend({
  series,
  activeSeries,
  onToggle,
}: {
  series: ChartSeries[];
  activeSeries: string | null;
  onToggle: (seriesName: string) => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      {series.map((item, index) => {
        const isActive = activeSeries === item.name;
        const isMuted = activeSeries !== null && !isActive;
        return (
          <Button
            aria-pressed={isActive}
            className={legendButtonClass}
            key={item.name}
            onClick={() => onToggle(item.name)}
            style={{ opacity: isMuted ? 0.45 : 1 }}
            title={`Toggle ${item.label ?? item.name}`}
            variant={isActive ? "secondary" : "ghost"}
          >
            <LegendDot color={seriesColor(item.color, index)} />
            {item.label ?? item.name}
          </Button>
        );
      })}
    </div>
  );
}

function EmptyState({
  title,
  description,
  height,
}: {
  title: string;
  description: string;
  height: number;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 rounded-md border border-border border-dashed p-6 text-center"
      style={{ height }}
    >
      <Gauge aria-hidden className="size-9.5 text-muted-foreground" />
      <p className="font-medium text-sm">{title}</p>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}

/**
 * Card with a smoothed area chart over time, a toggleable legend and optional
 * reference lines for a limit.
 */
export function AreaChartCard({
  name,
  data,
  series,
  value,
  groupedLegend,
  limit,
  percentageChange,
  percentageChangeTooltip,
  formatValue = defaultFormatValue,
  emptyState,
  height = DEFAULT_HEIGHT,
}: AreaChartCardProps) {
  const grouped = useGroupedLegend(groupedLegend);
  const [pinnedSeries, setPinnedSeries] = useState<string | null>(null);
  const chartData = useMemo(() => fillForward(data, series), [data, series]);

  const visibleSeries = useMemo(() => {
    if (grouped.isEnabled) {
      const group = groupedLegend?.groups.find(
        (item) => item.id === grouped.activeGroup
      );
      return group
        ? series.filter((item) => group.keys.includes(item.name))
        : series;
    }
    return pinnedSeries
      ? series.filter((item) => item.name === pinnedSeries)
      : series;
  }, [
    grouped.isEnabled,
    grouped.activeGroup,
    groupedLegend,
    pinnedSeries,
    series,
  ]);

  if (value === undefined) {
    return (
      <EmptyState
        description={
          emptyState?.description ?? "Data will appear here once it arrives."
        }
        height={height}
        title={emptyState?.title ?? "No data"}
      />
    );
  }

  const colorOf = (item: ChartSeries) =>
    seriesColor(
      item.color,
      series.findIndex((candidate) => candidate.name === item.name)
    );

  return (
    <ChartCard
      name={name}
      percentageChange={percentageChange}
      percentageChangeTooltip={percentageChangeTooltip}
      value={formatValue(value)}
      valueHelper={limitValueLabel(limit, formatValue)}
    >
      <ChartRoot
        aspectRatio={undefined}
        data={chartData}
        margin={{ bottom: 38, left: 28, right: 28, top: 20 }}
        style={{
          height: grouped.isEnabled ? height - GROUPED_LEGEND_HEIGHT : height,
        }}
        xDataKey="timestamp"
      >
        {visibleSeries.map((item) => (
          <Area
            curve={chartCurve}
            dataKey={item.name}
            fill={colorOf(item)}
            fillOpacity={0.1}
            gradientSpan={0.9}
            gradientToOpacity={0}
            key={`${item.name}-glow`}
            showHighlight={false}
            showLine={false}
          />
        ))}
        <Grid
          highlightRowStroke={
            limit?.hardLimit === undefined
              ? "var(--muted-foreground)"
              : "var(--destructive)"
          }
          highlightRowStrokeDasharray="4 4"
          highlightRowValues={referenceLineValues(limit)}
          horizontal
          numTicksRows={4}
          strokeOpacity={0.45}
        />
        {visibleSeries.map((item) => (
          <Line
            curve={chartCurve}
            dataKey={item.name}
            fadeEdges={false}
            key={item.name}
            showHighlight={false}
            stroke={colorOf(item)}
            strokeWidth={2}
          />
        ))}
        <XAxis numTicks={Math.min(6, chartData.length || 1)} />
        <ChartTooltip
          rows={(point) =>
            visibleSeries.flatMap((item) => {
              const pointValue = point[item.name];
              return typeof pointValue === "number"
                ? [
                    {
                      color: colorOf(item),
                      label: item.label ?? item.name,
                      value: formatValue(pointValue),
                    },
                  ]
                : [];
            })
          }
          showDatePill
        />
      </ChartRoot>
      {grouped.isEnabled && groupedLegend ? (
        <GroupedLegend
          activeGroup={grouped.activeGroup}
          config={groupedLegend}
          onHover={grouped.onHover}
          onToggle={grouped.onToggle}
          series={series}
        />
      ) : (
        <SeriesLegend
          activeSeries={pinnedSeries}
          onToggle={(seriesName) =>
            setPinnedSeries((previous) =>
              previous === seriesName ? null : seriesName
            )
          }
          series={series}
        />
      )}
    </ChartCard>
  );
}
