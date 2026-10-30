"use client";

import { BarChart } from "eclipse/components/ui/bar-chart";
import { ChartCard } from "eclipse/components/ui/chart-card";

const requests = Array.from({ length: 30 }, (_, day) =>
  Math.round(1200 + 400 * Math.sin(day / 3))
);

export const ChartCardExample = () => (
  <div className="w-full">
    <ChartCard
      name="Requests"
      percentageChange={8.2}
      percentageChangeTooltip="Compared with the previous 30 days"
      tooltip="Requests served per day"
      value="36.4k"
      valueHelper="of 50k"
    >
      <BarChart data={requests} labels={["Jun 1", "Jun 15", "Jun 30"]} />
    </ChartCard>
  </div>
);

export const ChartCardGraphHeaderExample = () => (
  <div className="w-full">
    <ChartCard
      headerVariant="graph"
      name="p95 latency"
      percentageChange={-3.1}
      value={182}
      valueUnit="ms"
    >
      <BarChart data={requests} />
    </ChartCard>
  </div>
);
