"use client";

import { AreaChartCard } from "eclipse/components/ui/area-chart";

const start = Date.UTC(2026, 5, 1);
const DAY_MS = 24 * 60 * 60 * 1000;
const data = Array.from({ length: 30 }, (_, day) => ({
  cached: Math.round(800 + 250 * Math.sin(day / 2.8 + 1)),
  errors: Math.round(60 + 30 * Math.sin(day / 2)),
  reads: Math.round(2400 + 700 * Math.sin(day / 3)),
  timestamp: new Date(start + day * DAY_MS).toISOString(),
  writes: Math.round(900 + 300 * Math.sin(day / 2.6 + 2)),
}));
const series = [
  { label: "Reads", name: "reads" },
  { label: "Writes", name: "writes" },
];
const compact = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  notation: "compact",
});

export const AreaChartExample = () => (
  <div className="w-full">
    <AreaChartCard
      data={data}
      formatValue={(value) => compact.format(value)}
      height={300}
      limit={{ included: 3500 }}
      name="Requests per day"
      percentageChange={12.4}
      percentageChangeTooltip="Compared with the previous 30 days"
      series={series}
      value={3310}
    />
  </div>
);

export const AreaChartGroupedExample = () => (
  <div className="w-full">
    <AreaChartCard
      data={data}
      groupedLegend={{
        enabled: true,
        groups: [
          { id: "traffic", keys: ["reads", "writes"], label: "Traffic" },
          { id: "health", keys: ["cached", "errors"], label: "Health" },
        ],
      }}
      height={340}
      name="Requests per day"
      series={[
        ...series,
        { label: "Cached", name: "cached" },
        { label: "Errors", name: "errors" },
      ]}
      value={4210}
    />
  </div>
);

export const AreaChartEmptyExample = () => (
  <div className="w-full">
    <AreaChartCard
      data={[]}
      height={220}
      name="Requests per day"
      series={series}
    />
  </div>
);
