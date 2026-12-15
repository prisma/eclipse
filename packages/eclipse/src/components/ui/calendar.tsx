"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { DayPicker, DayButton } from "react-day-picker";

import { cn } from "@/lib/utils";

const navButton =
  "inline-flex size-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/50 aria-disabled:pointer-events-none aria-disabled:opacity-40";

function CalendarDayButton({
  className,
  modifiers,
  ...props
}: ComponentProps<typeof DayButton>) {
  return (
    <DayButton
      {...props}
      modifiers={modifiers}
      className={cn(
        "size-8 cursor-pointer rounded-md border-0 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40",
        modifiers["outside"] ? "text-muted-foreground" : "text-foreground",
        modifiers["today"] && "font-semibold",
        modifiers["selected"]
          ? "bg-success/15 font-semibold hover:bg-success/20"
          : "bg-transparent hover:bg-success/10",
        className
      )}
    />
  );
}

export function Calendar({
  className,
  classNames,
  components,
  ...props
}: ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays
      className={cn("w-fit", className)}
      classNames={{
        button_next: navButton,
        button_previous: navButton,
        caption_label: "select-none font-medium text-foreground text-sm",
        day: "size-8 p-0 text-center",
        hidden: "invisible",
        month: "flex w-full flex-col gap-3",
        month_caption: "flex h-8 w-full items-center justify-center px-8",
        month_grid: "w-full border-collapse",
        months: "relative flex flex-col gap-4",
        nav: "absolute inset-x-0 top-0 flex w-full items-center justify-between",
        week: "mt-1 flex w-full",
        weekday:
          "size-8 select-none text-center font-normal text-muted-foreground text-xs leading-8",
        weekdays: "flex",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeftIcon aria-hidden className="size-4" />
          ) : (
            <ChevronRightIcon aria-hidden className="size-4" />
          ),
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}
