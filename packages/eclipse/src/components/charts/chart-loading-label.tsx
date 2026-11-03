"use client";

import { motion } from "motion/react";

import { ShimmeringText } from "@/components/ui/shimmering-text";
import { cn } from "@/lib/utils";

const CHART_LOADING_LABEL_EXIT_S = 0.45;
const CHART_LOADING_LABEL_EXIT_Y_PX = 30;
const CHART_LOADING_LABEL_EASE = [0.85, 0, 0.15, 1] as const;

export interface ChartLoadingLabelProps {
  /** Label shown centered over the chart. */
  text?: string;
  className?: string;
  /** Animate down, fade, and blur during loading → ready handoff. */
  exiting?: boolean;
}

export function ChartLoadingLabel({
  text = "Loading",
  className,
  exiting = false,
}: ChartLoadingLabelProps) {
  if (!text.trim()) {
    return null;
  }

  return (
    <motion.div
      animate={{
        filter: exiting ? "blur(2px)" : "blur(0px)",
        opacity: exiting ? 0 : 1,
        y: exiting ? CHART_LOADING_LABEL_EXIT_Y_PX : 0,
      }}
      aria-live="polite"
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center",
        className
      )}
      initial={false}
      role="status"
      transition={{
        duration: CHART_LOADING_LABEL_EXIT_S,
        ease: [...CHART_LOADING_LABEL_EASE],
      }}
    >
      <ShimmeringText
        className="font-medium text-sm [--color:var(--muted-foreground)] [--shimmering-color:var(--foreground)]"
        text={text}
      />
    </motion.div>
  );
}
