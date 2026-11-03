"use client";

import type { HTMLAttributes } from "react";

import { Bar } from "@/components/charts/bar";
import type { BarLineCap } from "@/components/charts/bar";
import { BarChart as ChartRoot } from "@/components/charts/bar-chart";
import { ChartConfigProvider } from "@/components/charts/chart-config-context";
import {
  chartCssVars,
  useChartStable,
  useYScale,
} from "@/components/charts/chart-context";
import { Grid } from "@/components/charts/grid";
import { ChartTooltip } from "@/components/charts/tooltip/chart-tooltip";
import { YAxis } from "@/components/charts/y-axis";
import { cn } from "@/lib/utils";

export interface BarChartSeries {
  label: string;
  values: number[];
  color?: string;
  fill?: string;
  dataKey?: string;
}

type BarChartBaseProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "color"
> & {
  labels?: string[];
  dates?: (Date | string)[];
  width?: number;
  height?: number;
  valueSuffix?: string;
  interactive?: boolean;
  animate?: boolean;
  yAxis?: boolean;
  yAxisFormatter?: (value: number) => string;
  yAxisTickCount?: number;
};

export type UsageBarChartProps = BarChartBaseProps & {
  variant?: "usage";
  data: number[];
  color?: string;
  fill?: string;
  seriesLabel?: string;
  limit?: number | null;
  limitLabel?: string | null;
  limitColor?: string;
};

export type HeroBarChartProps = BarChartBaseProps & {
  variant: "hero";
  series: BarChartSeries[];
  stacked?: boolean;
  stackGap?: number;
  barGap?: number;
  barWidth?: number;
  groupGap?: number;
  lineCap?: BarLineCap;
  gridCount?: number;
  fade?: boolean;
};

export type BarChartProps = UsageBarChartProps | HeroBarChartProps;

type KeyedBarChartSeries = BarChartSeries & {
  color: string;
  fill: string;
  dataKey: string;
};

const USAGE_DATA_KEY = "usage";
const LIMIT_DATA_KEY = "__limit";
const DEFAULT_DATE = Date.UTC(2026, 5, 1);
const DAY_MS = 24 * 60 * 60 * 1000;
const numberFormatter = new Intl.NumberFormat("en-US");
const seriesColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];
const crosshairColor = "color-mix(in srgb, var(--foreground) 28%, transparent)";
const tooltipPanelClass =
  "*:rounded-md *:border *:border-border *:shadow-md *:backdrop-blur-none";
const dottedBackgroundClass =
  "bg-[radial-gradient(circle,color-mix(in_srgb,var(--foreground)_14%,transparent)_1px,transparent_1.2px)] bg-size-[14px_14px] bg-position-[3px_3px]";

const chartMotion = {
  highlightSpring: { damping: 28, stiffness: 220 },
  tooltipBoxSpring: { damping: 22, stiffness: 180 },
  tooltipSpring: { damping: 30, stiffness: 320 },
};

function dateAt(index: number, dates?: (Date | string)[]) {
  const value = dates?.[index];
  if (value) {
    const date = value instanceof Date ? value : new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date;
    }
  }

  return new Date(DEFAULT_DATE + index * DAY_MS);
}

function buildSeriesData(
  series: KeyedBarChartSeries[],
  dates?: (Date | string)[]
) {
  const length = Math.max(0, ...series.map((item) => item.values.length));

  return Array.from({ length }, (_, index) => {
    const point: Record<string, unknown> = { date: dateAt(index, dates) };
    for (const item of series) {
      point[item.dataKey] = item.values[index];
    }
    return point;
  });
}

function labelIndices(labelCount: number, dataLength: number) {
  if (labelCount <= 0 || dataLength <= 0) {
    return [];
  }

  if (labelCount === 1 || dataLength === 1) {
    return [0];
  }

  return Array.from({ length: labelCount }, (_, index) =>
    Math.round((index / (labelCount - 1)) * (dataLength - 1))
  );
}

function labelAnchor(index: number, count: number) {
  if (index === 0) {
    return "start";
  }
  return index === count - 1 ? "end" : "middle";
}

function formatValue(value: unknown, suffix: string) {
  if (typeof value !== "number") {
    return "No data";
  }

  return `${numberFormatter.format(value)}${suffix}`;
}

function StaticVerticalGrid({ labels }: { labels: string[] }) {
  const { barScale, barXAccessor, bandWidth, data, innerHeight } =
    useChartStable();
  const indices = labelIndices(labels.length, data.length);

  if (!(barScale && barXAccessor && bandWidth)) {
    return null;
  }

  return (
    <g>
      {indices.map((index) => {
        const point = data[index];
        if (!point) {
          return null;
        }

        const x = (barScale(barXAccessor(point)) ?? 0) + bandWidth / 2;
        return (
          <line
            key={`grid-${index}`}
            opacity={0.72}
            stroke="var(--border)"
            strokeDasharray="3 5"
            vectorEffect="non-scaling-stroke"
            x1={x}
            x2={x}
            y1={0}
            y2={innerHeight}
          />
        );
      })}
      <line
        opacity={0.9}
        stroke="var(--border)"
        vectorEffect="non-scaling-stroke"
        x1={0}
        x2="100%"
        y1={innerHeight}
        y2={innerHeight}
      />
    </g>
  );
}

function UsageLimitLine({
  limit,
  label,
  limitColor,
}: {
  limit: number;
  label?: string | null;
  limitColor: string;
}) {
  const { innerWidth } = useChartStable();
  const yScale = useYScale();
  const y = yScale(limit) ?? 0;

  return (
    <g>
      <line
        opacity={0.85}
        stroke={limitColor}
        strokeDasharray="5 5"
        vectorEffect="non-scaling-stroke"
        x1={0}
        x2={innerWidth}
        y1={y}
        y2={y}
      />
      {label ? (
        <text
          className="font-mono uppercase tracking-[0.1em]"
          fill={limitColor}
          fontSize={8.5}
          textAnchor="end"
          x={innerWidth - 2}
          y={y - 6}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function StaticXAxis({
  labels,
  offset,
  fontSize,
}: {
  labels: string[];
  offset: number;
  fontSize: number;
}) {
  const { barScale, barXAccessor, bandWidth, data, innerHeight } =
    useChartStable();
  const indices = labelIndices(labels.length, data.length);

  if (
    !(
      labels.length > 0 &&
      indices.length > 0 &&
      barScale &&
      barXAccessor &&
      bandWidth
    )
  ) {
    return null;
  }

  return (
    <g>
      {labels.map((label, labelIndex) => {
        const dataIndex = indices[labelIndex];
        const point = dataIndex === undefined ? undefined : data[dataIndex];
        if (!point) {
          return null;
        }

        const x = (barScale(barXAccessor(point)) ?? 0) + bandWidth / 2;

        return (
          <text
            className="font-mono"
            fill="var(--muted-foreground)"
            fontSize={fontSize}
            key={`${label}-${labelIndex}`}
            textAnchor={labelAnchor(labelIndex, labels.length)}
            x={x}
            y={innerHeight + offset}
          >
            {label}
          </text>
        );
      })}
    </g>
  );
}

// oxlint-disable-next-line eslint/complexity -- each prop default counts as a branch
function UsageBarChart({
  data,
  labels = [],
  dates,
  width = 600,
  height = 150,
  color = chartCssVars.lineSecondary,
  fill,
  seriesLabel = "Usage",
  limit = null,
  limitLabel = null,
  limitColor = "var(--warning)",
  valueSuffix = "",
  interactive = true,
  animate = true,
  yAxis = false,
  yAxisFormatter,
  yAxisTickCount = 4,
  className,
  ...props
}: UsageBarChartProps) {
  const chartData = data.map((value, index) => ({
    date: dateAt(index, dates),
    [USAGE_DATA_KEY]: value,
    ...(limit === null ? {} : { [LIMIT_DATA_KEY]: limit }),
  }));

  return (
    <div
      className={cn("w-full text-foreground", className)}
      data-slot="bar-chart"
      {...props}
    >
      <ChartConfigProvider value={chartMotion}>
        <ChartRoot
          animationDuration={animate ? 1100 : 0}
          aspectRatio={`${width} / ${height}`}
          barGap={0.34}
          className="w-full"
          data={chartData}
          margin={{ bottom: 18, left: yAxis ? 34 : 0, right: 0, top: 8 }}
          xDataKey="date"
        >
          <StaticVerticalGrid labels={labels} />
          <Grid
            fadeHorizontal={false}
            horizontal
            numTicksRows={3}
            stroke={chartCssVars.grid}
            strokeDasharray="4 6"
            strokeOpacity={0.7}
            vertical={false}
          />
          {yAxis ? (
            <YAxis numTicks={yAxisTickCount} tickFormatter={yAxisFormatter} />
          ) : null}
          {limit === null ? null : (
            <UsageLimitLine
              label={limitLabel}
              limit={limit}
              limitColor={limitColor}
            />
          )}
          <Bar
            animate={animate}
            dataKey={USAGE_DATA_KEY}
            fadedOpacity={0.38}
            fill={fill ?? color}
            lineCap={3}
            stroke={color}
          />
          {limit === null ? null : (
            <Bar
              animate={false}
              dataKey={LIMIT_DATA_KEY}
              fadedOpacity={1}
              fill="transparent"
              lineCap="butt"
              stroke="transparent"
            />
          )}
          <StaticXAxis fontSize={9} labels={labels} offset={14} />
          {interactive ? (
            <ChartTooltip
              className={tooltipPanelClass}
              damping={16}
              indicatorColor={crosshairColor}
              indicatorDasharray="3 3"
              indicatorFadeEdges="none"
              rows={(point) => [
                {
                  color,
                  label: seriesLabel,
                  value: formatValue(point[USAGE_DATA_KEY], valueSuffix),
                },
              ]}
              showDatePill={false}
              showDots
            />
          ) : null}
        </ChartRoot>
      </ChartConfigProvider>
    </div>
  );
}

function HeroBarChart({
  series,
  labels = [],
  dates,
  width = 700,
  height = 320,
  valueSuffix = "",
  interactive = true,
  animate = true,
  yAxis = false,
  yAxisFormatter,
  yAxisTickCount = 5,
  stacked = false,
  stackGap = 2,
  barGap = 0.32,
  barWidth,
  groupGap = 2,
  lineCap = 3,
  gridCount = 5,
  fade = true,
  className,
  ...props
}: HeroBarChartProps) {
  const keyedSeries: KeyedBarChartSeries[] = series.map((item, index) => {
    const color =
      item.color ??
      seriesColors[index % seriesColors.length] ??
      chartCssVars.linePrimary;
    return {
      ...item,
      color,
      dataKey: item.dataKey ?? `series${index}`,
      fill: item.fill ?? color,
    };
  });
  const chartData = buildSeriesData(keyedSeries, dates);

  return (
    <div
      className={cn("w-full text-foreground", className)}
      data-slot="bar-chart"
      {...props}
    >
      <ChartConfigProvider value={chartMotion}>
        <ChartRoot
          animationDuration={animate ? 1100 : 0}
          aspectRatio={`${width} / ${height}`}
          barGap={barGap}
          barWidth={barWidth}
          className={cn("w-full", dottedBackgroundClass)}
          data={chartData}
          margin={{ bottom: 30, left: yAxis ? 44 : 6, right: 6, top: 26 }}
          stackGap={stackGap}
          stacked={stacked}
          xDataKey="date"
        >
          <Grid
            fadeHorizontal={fade}
            horizontal
            numTicksRows={gridCount}
            stroke={chartCssVars.grid}
            strokeDasharray="4 6"
            strokeOpacity={0.8}
            vertical={false}
          />
          {yAxis ? (
            <YAxis numTicks={yAxisTickCount} tickFormatter={yAxisFormatter} />
          ) : null}
          {keyedSeries.map((item) => (
            <Bar
              animate={animate}
              dataKey={item.dataKey}
              fadedOpacity={0.34}
              fill={item.fill}
              groupGap={groupGap}
              key={item.dataKey}
              lineCap={lineCap}
              stackGap={stackGap}
              stroke={item.color}
            />
          ))}
          <StaticXAxis fontSize={10} labels={labels} offset={22} />
          {interactive ? (
            <ChartTooltip
              className={tooltipPanelClass}
              damping={16}
              indicatorColor={crosshairColor}
              indicatorDasharray="3 3"
              indicatorFadeEdges="none"
              rows={(point) =>
                keyedSeries.map((item) => ({
                  color: item.color,
                  label: item.label,
                  value: formatValue(point[item.dataKey], valueSuffix),
                }))
              }
              showDatePill={false}
            />
          ) : null}
        </ChartRoot>
      </ChartConfigProvider>
    </div>
  );
}

/**
 * Bar chart over a daily series. The `usage` variant draws one series against
 * an optional limit; the `hero` variant draws several series, grouped or stacked.
 */
export function BarChart(props: BarChartProps) {
  if (props.variant === "hero") {
    return <HeroBarChart {...props} />;
  }

  return <UsageBarChart {...props} />;
}

// The chart root routes children by displayName.
StaticVerticalGrid.displayName = "Grid";
UsageLimitLine.displayName = "Grid";
StaticXAxis.displayName = "XAxis";
