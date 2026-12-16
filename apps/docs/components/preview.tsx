"use client";

import { PortalClassName } from "eclipse/components/ui/portal";
import type { ReactNode } from "react";

// Static form IDs in the second example must point to its own controls.
const scopeDarkLabels = (root: HTMLElement | null) => {
  if (!root) {
    return;
  }
  for (const label of root.querySelectorAll<HTMLLabelElement>("label[for]")) {
    const control = root.querySelector<HTMLElement>(
      `#${CSS.escape(label.htmlFor)}`
    );
    if (control && label.control !== control) {
      control.id = `dark-${control.id}`;
      label.htmlFor = control.id;
    }
  }
};

export const PreviewPair = ({ children }: { children: ReactNode }) => (
  <div className="example">
    <div className="flex min-h-32 min-w-0 flex-wrap items-center justify-center-safe gap-3 overflow-x-auto bg-card p-4 text-foreground sm:p-6">
      {children}
    </div>
    <div
      ref={scopeDarkLabels}
      className="dark min-h-32 min-w-0 flex-wrap items-center justify-center-safe gap-3 overflow-x-auto bg-card p-4 text-foreground sm:p-6"
    >
      <PortalClassName value="dark text-foreground">{children}</PortalClassName>
    </div>
  </div>
);
