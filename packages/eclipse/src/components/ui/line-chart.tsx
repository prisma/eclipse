"use client";

import { curveMonotoneX } from "@visx/curve";
import type { HTMLAttributes } from "react";

import { Area } from "@/components/charts/area";
import { ChartConfigProvider } from "@/components/charts/chart-config-context";
import {
  chartCssVars,
  useChart,
  useChartStable,
  useYScale,
} from "@/components/charts/chart-context";
import { Grid } from "@/components/charts/grid";
import { Line } from "@/components/charts/line";
import { LineChart as ChartRoot } from "@/components/charts/line-chart";
import { ChartTooltip } from "@/components/charts/tooltip/chart-tooltip";
import { YAxis } from "@/components/charts/y-axis";
import { cn } from "@/lib/utils";

export interface LineChartSeries {
  label: string;
  values: (number | null)[];
  color?: string;
  dataKey?: string;
  /** Index from which this series is drawn dashed, for example a projection. */
  dashFromIndex?: number;
}

type LineChartBaseProps = Omit<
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

export type UsageLineChartProps = LineChartBaseProps & {
  variant?: "usage";
  data: number[];
  color?: string;
  seriesLabel?: string;
  limit?: number | null;
  limitLabel?: string | null;
  limitColor?: string;
  limitStatus?: boolean;
};

export type HeroLineChartProps = LineChartBaseProps & {
  variant: "hero";
  series: LineChartSeries[];
  area?: boolean;
  line?: boolean;
  limit?: number | null;
  limitLabel?: string | null;
  limitColor?: string;
  limitStatus?: boolean;
  fillOpacity?: number;
  strokeWidth?: number;
  fade?: boolean;
  gridCount?: number;
  markers?: boolean;
  dashFromIndex?: number;
};

export type LineChartProps = UsageLineChartProps | HeroLineChartProps;

type KeyedLineChartSeries = LineChartSeries & {
  color: string;
  dataKey: string;
};

const USAGE_DATA_KEY = "usage";
const LIMIT_DATA_KEY = "__limit";
const DEFAULT_DATE = Date.UTC(2026, 5, 1);
const DAY_MS = 24 * 60 * 60 * 1000;
const numberFormatter = new Intl.NumberFormat("en-US");
const compactNumberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  notation: "compact",
});
const NEAR_LIMIT_RATIO = 0.8;
/** Gap between the top value tick and a limit line pinned above the scale. */
const OFF_SCALE_TICK_GAP = 32;
/** Keeps a pinned limit line above the plot edge when headroom is large. */
const OFF_SCALE_MIN_LIFT = 8;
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
  series: KeyedLineChartSeries[],
  dates?: (Date | string)[],
  limit?: number | null
) {
  const length = Math.max(0, ...series.map((item) => item.values.length));

  return Array.from({ length }, (_, index) => {
    const point: Record<string, unknown> = {
      date: dateAt(index, dates),
      ...(limit === null || limit === undefined
        ? {}
        : { [LIMIT_DATA_KEY]: limit }),
    };
    for (const item of series) {
      point[item.dataKey] = item.values[index];
    }
    return point;
  });
}

function latestNumericValue(values: (number | null)[]) {
  for (let index = values.length - 1; index >= 0; index -= 1) {
    const value = values[index];
    if (typeof value === "number") {
      return value;
    }
  }

  return null;
}

function latestSeriesTotal(series: KeyedLineChartSeries[]) {
  let total = 0;
  let hasValue = false;
  for (const item of series) {
    const value = latestNumericValue(item.values);
    if (value !== null) {
      total += value;
      hasValue = true;
    }
  }

  return hasValue ? total : null;
}

function shouldIncludeLimitInScale(value: number, limit?: number | null) {
  return (
    typeof limit === "number" && limit > 0 && value >= limit * NEAR_LIMIT_RATIO
  );
}

function formatCompactNumber(value: number) {
  return compactNumberFormatter.format(Math.max(0, value));
}

function limitStatus(value: number, limit: number) {
  if (value > limit) {
    const over = formatCompactNumber(value - limit);
    return {
      inlineLabel: `over limit +${over}`,
      label: `over limit · +${over}`,
      variant: "over" as const,
    };
  }

  const usedRatio = limit > 0 ? value / limit : 0;
  const usedPercent = Math.round(usedRatio * 100);
  if (usedRatio >= NEAR_LIMIT_RATIO) {
    const remaining = formatCompactNumber(limit - value);
    const label = `${usedPercent}% used · ${remaining} remaining`;
    return { inlineLabel: label, label, variant: "within" as const };
  }

  return {
    inlineLabel: `${usedPercent}% used`,
    label: `${usedPercent}% used of ${formatCompactNumber(limit)}`,
    variant: "within" as const,
  };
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
  const { data, innerHeight, xAccessor, xScale } = useChartStable();
  const indices = labelIndices(labels.length, data.length);

  return (
    <g>
      {indices.map((index) => {
        const point = data[index];
        if (!point) {
          return null;
        }

        const x = xScale(xAccessor(point)) ?? 0;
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

function limitLineY({
  offScale,
  limit,
  tickCount,
  innerHeight,
  yScale,
}: {
  offScale: boolean;
  limit: number;
  tickCount: number;
  innerHeight: number;
  yScale: ReturnType<typeof useYScale>;
}) {
  // Off-scale lines sit a fixed gap above the top tick, not the plot edge, so
  // the break looks the same however the auto domain rounds.
  if (offScale) {
    const ticks = yScale.ticks(Math.max(1, tickCount));
    const topTick = ticks.at(-1) ?? yScale.domain()[1] ?? 0;
    return Math.min(
      -OFF_SCALE_MIN_LIFT,
      (yScale(topTick) ?? 0) - OFF_SCALE_TICK_GAP
    );
  }
  return Math.max(0, Math.min(innerHeight, yScale(limit) ?? 0));
}

function UsageLimitLine({
  limit,
  label,
  limitColor,
  mode,
  showStatus,
  value,
  tickCount,
}: {
  limit: number;
  label?: string | null;
  limitColor: string;
  mode: "in-scale" | "off-scale";
  showStatus: boolean;
  value: number;
  tickCount: number;
}) {
  const { innerHeight, innerWidth, margin } = useChartStable();
  const yScale = useYScale();
  const offScale = mode === "off-scale";
  // The off-scale value sits in the y-axis gutter, which needs a left margin.
  const showAxisValue = showStatus && offScale && margin.left >= 24;
  const y = limitLineY({ innerHeight, limit, offScale, tickCount, yScale });
  const status = showStatus ? limitStatus(value, limit) : null;
  const annotationLabel =
    label && status
      ? `${label} - ${status.inlineLabel}`
      : (label ?? status?.label);
  const isOver = status?.variant === "over";
  const color = isOver ? "var(--destructive)" : limitColor;

  return (
    <g>
      <line
        opacity={isOver ? 0.9 : 0.85}
        stroke={color}
        strokeDasharray="5 5"
        vectorEffect="non-scaling-stroke"
        x1={0}
        x2={innerWidth}
        y1={y}
        y2={y}
      />
      {showAxisValue ? (
        <text
          className="font-medium font-mono"
          dominantBaseline="middle"
          fill={color}
          fontSize={10}
          textAnchor="end"
          x={-10}
          y={y}
        >
          {formatCompactNumber(limit)}
        </text>
      ) : null}
      {annotationLabel ? (
        <text
          className="font-mono uppercase tracking-[0.1em]"
          fill={color}
          fontSize={8.5}
          textAnchor="end"
          x={innerWidth - 2}
          y={y - 6}
        >
          {annotationLabel}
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
  const { data, innerHeight, xAccessor, xScale } = useChartStable();
  const indices = labelIndices(labels.length, data.length);

  if (labels.length === 0 || indices.length === 0) {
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

        const x = xScale(xAccessor(point)) ?? 0;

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

function HoverPoint({ dataKey, color }: { dataKey: string; color: string }) {
  const { tooltipData } = useChart();
  const y = tooltipData?.yPositions[dataKey];
  if (!tooltipData || y === undefined) {
    return null;
  }

  return (
    <circle
      cx={tooltipData.x}
      cy={y}
      fill={color}
      r={3.6}
      stroke="var(--card)"
      strokeWidth={2}
    />
  );
}

function TerminalPointMarker({
  seriesKey,
  color,
}: {
  seriesKey: string;
  color: string;
}) {
  const { data, xAccessor, xScale } = useChartStable();
  const yScale = useYScale();

  for (let index = data.length - 1; index >= 0; index -= 1) {
    const point = data[index];
    const value = point?.[seriesKey];
    if (point && typeof value === "number") {
      return (
        <circle
          cx={xScale(xAccessor(point)) ?? 0}
          cy={yScale(value) ?? 0}
          fill="var(--card)"
          r={3.8}
          stroke={color}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      );
    }
  }

  return null;
}

// oxlint-disable-next-line eslint/complexity -- each prop default counts as a branch
function UsageLineChart({
  data,
  labels = [],
  dates,
  width = 600,
  height = 150,
  color = "var(--success)",
  seriesLabel = "Usage",
  limit = null,
  limitLabel = null,
  limitColor = "var(--warning)",
  limitStatus: showLimitStatus = false,
  valueSuffix = "",
  interactive = true,
  animate = true,
  yAxis = false,
  yAxisFormatter,
  yAxisTickCount = 4,
  className,
  ...props
}: UsageLineChartProps) {
  const currentValue = latestNumericValue(data) ?? 0;
  const showLimitInScale = shouldIncludeLimitInScale(currentValue, limit);
  const offScaleLimit = limit !== null && !showLimitInScale;
  const chartData = data.map((value, index) => ({
    date: dateAt(index, dates),
    [USAGE_DATA_KEY]: value,
    ...(showLimitInScale && limit !== null ? { [LIMIT_DATA_KEY]: limit } : {}),
  }));

  return (
    <div
      className={cn("w-full text-foreground", className)}
      data-slot="line-chart"
      {...props}
    >
      <ChartConfigProvider value={chartMotion}>
        <ChartRoot
          animationDuration={animate ? 1100 : 0}
          aspectRatio={`${width} / ${height}`}
          className="w-full"
          data={chartData}
          margin={{
            bottom: 18,
            left: yAxis ? 34 : 0,
            right: 0,
            top: offScaleLimit ? 44 : 8,
          }}
          xDataKey="date"
        >
          <StaticVerticalGrid labels={labels} />
          {yAxis ? (
            <YAxis numTicks={yAxisTickCount} tickFormatter={yAxisFormatter} />
          ) : null}
          {limit === null ? null : (
            <UsageLimitLine
              label={limitLabel}
              limit={limit}
              limitColor={limitColor}
              mode={showLimitInScale ? "in-scale" : "off-scale"}
              showStatus={showLimitStatus}
              tickCount={yAxisTickCount}
              value={currentValue}
            />
          )}
          <Line
            animate={animate}
            curve={curveMonotoneX}
            dataKey={USAGE_DATA_KEY}
            fadeEdges={false}
            showHighlight={interactive}
            stroke={color}
            strokeWidth={1.6}
          />
          {showLimitInScale ? (
            <Line
              animate={false}
              dataKey={LIMIT_DATA_KEY}
              fadeEdges={false}
              showHighlight={false}
              stroke="transparent"
              strokeWidth={0}
            />
          ) : null}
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
              showDots={false}
            />
          ) : null}
          {interactive ? (
            <HoverPoint color={color} dataKey={USAGE_DATA_KEY} />
          ) : null}
        </ChartRoot>
      </ChartConfigProvider>
    </div>
  );
}

// oxlint-disable-next-line eslint/complexity -- each prop default counts as a branch
function HeroLineChart({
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
  area = true,
  line = true,
  limit = null,
  limitLabel = null,
  limitColor = "var(--warning)",
  limitStatus: showLimitStatus = false,
  fillOpacity = 0.4,
  strokeWidth = 2,
  fade = true,
  gridCount = 5,
  markers = false,
  dashFromIndex,
  className,
  ...props
}: HeroLineChartProps) {
  const keyedSeries: KeyedLineChartSeries[] = series.map((item, index) => ({
    ...item,
    color:
      item.color ??
      seriesColors[index % seriesColors.length] ??
      chartCssVars.linePrimary,
    dataKey: item.dataKey ?? `series${index}`,
  }));
  // Later series render first so the first series paints on top.
  const renderedSeries = [...keyedSeries];
  renderedSeries.reverse();
  const [firstSeries] = keyedSeries;
  const currentValue = latestSeriesTotal(keyedSeries) ?? 0;
  const showLimitInScale = shouldIncludeLimitInScale(currentValue, limit);
  const offScaleLimit = limit !== null && !showLimitInScale;
  const chartData = buildSeriesData(
    keyedSeries,
    dates,
    showLimitInScale ? limit : null
  );

  return (
    <div
      className={cn("w-full text-foreground", className)}
      data-slot="line-chart"
      {...props}
    >
      <ChartConfigProvider value={chartMotion}>
        <ChartRoot
          animationDuration={animate ? 1100 : 0}
          aspectRatio={`${width} / ${height}`}
          className={cn("w-full", !showLimitStatus && dottedBackgroundClass)}
          data={chartData}
          margin={{
            bottom: 30,
            left: yAxis ? 44 : 6,
            right: 6,
            top: offScaleLimit ? 52 : 26,
          }}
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
          {limit === null ? null : (
            <UsageLimitLine
              label={limitLabel}
              limit={limit}
              limitColor={limitColor}
              mode={showLimitInScale ? "in-scale" : "off-scale"}
              showStatus={showLimitStatus}
              tickCount={yAxisTickCount}
              value={currentValue}
            />
          )}
          {area
            ? renderedSeries.map((item) => (
                <Area
                  animate={animate}
                  curve={curveMonotoneX}
                  dataKey={item.dataKey}
                  fadeEdges={fade}
                  fill={item.color}
                  fillOpacity={fillOpacity}
                  gradientToOpacity={0}
                  key={`area-${item.dataKey}`}
                  showHighlight={interactive}
                  showLine={false}
                />
              ))
            : null}
          {line
            ? renderedSeries.map((item) => (
                <Line
                  animate={animate}
                  curve={curveMonotoneX}
                  dashFromIndex={item.dashFromIndex ?? dashFromIndex}
                  dataKey={item.dataKey}
                  fadeEdges={fade}
                  key={`line-${item.dataKey}`}
                  markers={{ fill: item.color, stroke: item.color }}
                  showHighlight={interactive}
                  showMarkers={markers}
                  stroke={item.color}
                  strokeWidth={strokeWidth}
                />
              ))
            : null}
          {showLimitInScale ? (
            <Line
              animate={false}
              dataKey={LIMIT_DATA_KEY}
              fadeEdges={false}
              showHighlight={false}
              stroke="transparent"
              strokeWidth={0}
            />
          ) : null}
          {showLimitStatus && line && firstSeries ? (
            <TerminalPointMarker
              color={firstSeries.color}
              seriesKey={firstSeries.dataKey}
            />
          ) : null}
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
 * Line chart over a daily series. The `usage` variant draws one series against
 * an optional limit; the `hero` variant draws several series with area fills.
 */
export function LineChart(props: LineChartProps) {
  if (props.variant === "hero") {
    return <HeroLineChart {...props} />;
  }

  return <UsageLineChart {...props} />;
}

// The chart root routes children by displayName.
StaticVerticalGrid.displayName = "Grid";
UsageLimitLine.displayName = "Grid";
StaticXAxis.displayName = "XAxis";
HoverPoint.displayName = "ChartMarkers";
TerminalPointMarker.displayName = "ChartMarkers";
