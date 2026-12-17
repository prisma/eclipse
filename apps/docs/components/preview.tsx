"use client";

import { PortalClassName } from "eclipse/components/ui/portal";
import { Moon, Sun } from "lucide-react";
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

const themes = [
  { Icon: Sun, name: "Light", scope: "light preview-light" },
  { Icon: Moon, name: "Dark", scope: "dark" },
];

export const PreviewPair = ({
  children,
  compact = false,
}: {
  children: ReactNode;
  compact?: boolean;
}) => (
  <div className="example" data-compact={compact || undefined}>
    {themes.map(({ name, scope, Icon }) => (
      <div
        key={name}
        ref={name === "Dark" ? scopeDarkLabels : undefined}
        className={`${scope} flex min-w-0 flex-col gap-5 bg-card p-5 text-foreground`}
      >
        <span className="flex items-center justify-center gap-1.5 text-muted-foreground text-xs">
          <Icon aria-hidden className="size-3.5" />
          {name}
        </span>
        <div className="docs-scroll flex min-h-16 min-w-0 flex-1 flex-wrap items-center justify-center-safe gap-3 p-1">
          <PortalClassName value={`${scope} text-foreground`}>
            {children}
          </PortalClassName>
        </div>
      </div>
    ))}
  </div>
);
