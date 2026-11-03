import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type NoDataSize = "xs" | "md" | "lg";

interface NoDataBaseProps {
  /** Height in pixels. */
  height?: number;
  size?: NoDataSize;
  className?: string;
}

export type NoDataProps = NoDataBaseProps &
  (
    | {
        error?: false;
        icon?: ReactNode;
        title?: ReactNode;
        description: ReactNode;
        children?: ReactNode;
      }
    | {
        /** Shows a compact failure line instead of the title and description. */
        error: true;
        message?: ReactNode;
      }
  );

const paddingClasses: Record<NoDataSize | "default", string> = {
  default: "p-12",
  lg: "p-6",
  md: "p-4",
  xs: "p-2",
};

/** Dashed fallback for a panel or chart with no data, or whose data failed to load. */
export function NoDataFallback(props: NoDataProps) {
  const { height = 100, size, className } = props;

  return (
    <div
      className={cn(
        "flex min-h-full items-center justify-center rounded-md border border-border border-dashed",
        className
      )}
      data-slot="no-data"
      style={{ height }}
    >
      <div
        className={cn("flex flex-col gap-6", paddingClasses[size ?? "default"])}
      >
        {props.error ? (
          <div className="flex items-center gap-3">
            <CircleAlert
              aria-hidden
              className="size-3.5 text-muted-foreground"
            />
            <p className="m-0 text-muted-foreground text-sm">
              {props.message ?? "No data found"}
            </p>
          </div>
        ) : (
          <>
            {props.icon ? (
              <div className="flex items-center justify-center text-foreground">
                {props.icon}
              </div>
            ) : null}
            <div className="flex flex-col items-center gap-2">
              <h3 className="m-0 text-center font-semibold text-base">
                {props.title ?? "No data"}
              </h3>
              <p className="m-0 text-center text-muted-foreground text-sm">
                {props.description}
              </p>
              {props.children}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
