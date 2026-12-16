"use client";

import type { ReactNode } from "react";

import { scopeDarkCopy, useMirror } from "@/components/docs-shell";

/** Mirrored pages already supply their own themed examples. */
export const Preview = ({ children }: { children: ReactNode }) => {
  const mirrored = useMirror();
  return (
    <div className="not-prose example">
      <div className="flex min-h-32 min-w-0 flex-wrap items-center justify-center gap-3 bg-background p-6">
        {children}
      </div>
      {!mirrored && (
        <div
          ref={scopeDarkCopy}
          className="dark min-h-32 min-w-0 flex-wrap items-center justify-center gap-3 bg-background p-6 text-foreground"
        >
          {children}
        </div>
      )}
    </div>
  );
};
