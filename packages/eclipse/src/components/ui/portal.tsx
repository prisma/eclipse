"use client";

import { createContext, useContext } from "react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// Portals mount under body, outside any theme applied to the trigger's subtree.
export const PortalClassName = createContext<string | undefined>(undefined);

export function PortalRoot({ className, ...props }: ComponentProps<"div">) {
  const scope = useContext(PortalClassName);
  return <div {...props} className={cn(scope, className)} />;
}
