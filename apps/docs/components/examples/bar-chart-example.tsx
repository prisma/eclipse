"use client";

import { BarChart } from "eclipse/components/ui/bar-chart";

const days = Array.from({ length: 30 }, (_, index) => index);
const requests = days.map((day) =>
  Math.round(1200 + 400 * Math.sin(day / 3) + 150 * Math.cos(day / 1.7))
);
const errors = days.map((day) =>
  Math.round(180 + 90 * Math.sin(day / 2.4 + 1))
);
const labels = ["Jun 1", "Jun 8", "Jun 15", "Jun 22", "Jun 30"];
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });
const series = [
  { label: "Requests", values: requests },
  { label: "Errors", values: errors },
];

export const BarChartUsageExample = () => (
  <div className="w-full">
    <BarChart
      data={requests}
      labels={labels}
      limit={1600}
      limitLabel="Limit 1,600"
      seriesLabel="Requests"
    />
  </div>
);

export const BarChartHeroExample = () => (
  <div className="w-full">
    <BarChart labels={labels} series={series} variant="hero" />
  </div>
);

export const BarChartStackedExample = () => (
  <div className="w-full">
    <BarChart labels={labels} series={series} stacked variant="hero" />
  </div>
);

export const BarChartYAxisExample = () => (
  <div className="w-full">
    <BarChart
      data={requests}
      labels={labels}
      seriesLabel="Requests"
      yAxis
      yAxisFormatter={(value) => compact.format(value)}
    />
  </div>
);

export const BarChartStaticExample = () => (
  <div className="w-full">
    <BarChart animate={false} data={requests} interactive={false} />
  </div>
);
