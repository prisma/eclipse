import "@/components/charts/tokens.css";

export interface ChartLegendItem {
  color?: string;
  label: string;
  dataKey?: string;
}

/** Horizontal series key, a colored dot and a label per series, shown beneath a chart. */
export function ChartLegend({ items }: { items: ChartLegendItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-4" data-slot="chart-legend">
      {items.map((item, index) => (
        <div
          className="flex flex-nowrap items-center gap-1.5"
          key={item.dataKey ?? `${item.label}-${index}`}
        >
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-full bg-current"
            style={{ color: item.color }}
          />
          <span className="font-medium text-muted-foreground text-xs leading-none">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
