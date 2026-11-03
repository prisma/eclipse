import type { ReactNode } from "react";

/** Renders an example twice, in the light and the dark theme. */
export const Preview = ({ children }: { children: ReactNode }) => (
  <div className="not-prose grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
    <div className="flex min-h-32 flex-wrap items-center justify-center gap-3 bg-background p-6">
      {children}
    </div>
    <div className="dark flex min-h-32 flex-wrap items-center justify-center gap-3 bg-background p-6 text-foreground">
      {children}
    </div>
  </div>
);
