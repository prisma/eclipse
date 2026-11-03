"use client";

import { LineChart } from "eclipse/components/ui/line-chart";

const days = Array.from({ length: 30 }, (_, index) => index);
const cumulative = days.map((day) =>
  Math.round(400 * (day + 1) + 600 * Math.sin(day / 4))
);
const reads = days.map((day) =>
  Math.round(2400 + 700 * Math.sin(day / 3) + 200 * Math.cos(day / 1.3))
);
const writes = days.map((day) =>
  Math.round(900 + 300 * Math.sin(day / 2.6 + 2))
);
const labels = ["Jun 1", "Jun 8", "Jun 15", "Jun 22", "Jun 30"];
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });
const actualDays = 20;
const projected = days.map((day) =>
  day < actualDays ? (cumulative[day] ?? 0) : Math.round(410 * (day + 1))
);

export const LineChartUsageExample = () => (
  <div className="w-full">
    <LineChart
      data={cumulative}
      labels={labels}
      limit={10_000}
      limitLabel="Limit 10k"
      limitStatus
      seriesLabel="Requests"
      yAxis
      yAxisFormatter={(value) => compact.format(value)}
    />
  </div>
);

export const LineChartHeroExample = () => (
  <div className="w-full">
    <LineChart
      labels={labels}
      series={[
        { label: "Reads", values: reads },
        { label: "Writes", values: writes },
      ]}
      variant="hero"
    />
  </div>
);

export const LineChartLinesExample = () => (
  <div className="w-full">
    <LineChart
      area={false}
      labels={labels}
      markers
      series={[
        { label: "Reads", values: reads },
        { label: "Writes", values: writes },
      ]}
      variant="hero"
    />
  </div>
);

export const LineChartProjectionExample = () => (
  <div className="w-full">
    <LineChart
      dashFromIndex={actualDays - 1}
      labels={labels}
      series={[{ label: "Requests", values: projected }]}
      variant="hero"
    />
  </div>
);

export const LineChartStaticExample = () => (
  <div className="w-full">
    <LineChart animate={false} data={cumulative} interactive={false} />
  </div>
);
