"use client";

import { useChartStable, useYScale } from "./chart-context";

export interface YAxisProps {
  numTicks?: number;
  tickFormatter?: (value: number) => string;
  yAxisId?: string | number;
}

const compactFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  notation: "compact",
});

function defaultTickFormatter(value: number) {
  return compactFormatter.format(value);
}

export function YAxis({
  numTicks = 4,
  tickFormatter = defaultTickFormatter,
  yAxisId,
}: YAxisProps) {
  const { innerHeight } = useChartStable();
  const yScale = useYScale(yAxisId);
  const ticks = yScale.ticks(numTicks);

  return (
    <g>
      {ticks.map((tick) => {
        const y = yScale(tick);
        if (y === undefined || y < 0 || y > innerHeight) {
          return null;
        }

        return (
          <text
            dominantBaseline="middle"
            fill="var(--muted-foreground)"
            fontFamily="var(--font-family-monospace)"
            fontSize={10}
            fontWeight={500}
            key={tick}
            opacity={0.95}
            textAnchor="end"
            x={-10}
            y={y}
          >
            {tickFormatter(tick)}
          </text>
        );
      })}
    </g>
  );
}

YAxis.displayName = "YAxis";
