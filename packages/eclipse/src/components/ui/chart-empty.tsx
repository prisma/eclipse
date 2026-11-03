import { LineChart } from "@/components/ui/line-chart";
import { cn } from "@/lib/utils";

export interface ChartEmptyProps {
  className?: string;
  /** Height passed to the underlying chart; sets its aspect ratio. */
  height?: number;
  /** Centered message over the empty grid. Pass `null` to hide it. */
  message?: string | null;
}

// A gentle wave so the dotted grid spaces evenly; the line itself is never drawn.
const PLACEHOLDER_SERIES = Array.from({ length: 30 }, (_, index) =>
  Math.round(24 + 16 * Math.sin(index / 3))
);

/** Empty state for a chart: the resting dotted grid with an optional message. */
export function ChartEmpty({
  className,
  height = 220,
  message = "No data yet",
}: ChartEmptyProps) {
  return (
    <div className={cn("relative w-full", className)} data-slot="chart-empty">
      <LineChart
        animate={false}
        area={false}
        className="h-full min-h-full"
        fade={false}
        height={height}
        interactive={false}
        line={false}
        series={[{ label: "", values: PLACEHOLDER_SERIES }]}
        variant="hero"
      />
      {message ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-medium text-muted-foreground text-sm">
            {message}
          </span>
        </div>
      ) : null}
    </div>
  );
}
