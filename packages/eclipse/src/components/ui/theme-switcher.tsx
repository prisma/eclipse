"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import type { ComponentProps } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

export type ThemeSwitcherValue = "light" | "dark" | "system";

const themeOptions = [
  { icon: Sun, label: "Light", value: "light" },
  { icon: Moon, label: "Dark", value: "dark" },
  { icon: Monitor, label: "System", value: "system" },
] as const;

type ThemeSwitcherProps = Omit<
  ComponentProps<typeof ToggleGroup>,
  "defaultValue" | "multiple" | "onValueChange" | "value"
> & {
  iconOnly?: boolean;
  options?: ThemeSwitcherValue[];
  value: ThemeSwitcherValue;
  onValueChange?: (value: ThemeSwitcherValue) => void;
};

/** Controlled light, dark and system picker. Wire it to `useTheme()` from next-themes. */
function ThemeSwitcher({
  iconOnly = false,
  options = ["light", "dark", "system"],
  value,
  onValueChange,
  ...props
}: ThemeSwitcherProps) {
  return (
    <ToggleGroup
      aria-label="Theme"
      onValueChange={([nextValue]) => {
        if (nextValue) {
          onValueChange?.(nextValue as ThemeSwitcherValue);
        }
      }}
      value={[value]}
      {...props}
    >
      {themeOptions
        .filter((option) => options.includes(option.value))
        .map((option) => (
          <ToggleGroupItem
            aria-label={option.label}
            className={cn(
              "min-w-24 data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-hairline data-pressed:hover:bg-card",
              iconOnly && "size-7 min-w-7 px-0"
            )}
            key={option.value}
            value={option.value}
          >
            <option.icon aria-hidden className="size-3" />
            {iconOnly ? null : option.label}
          </ToggleGroupItem>
        ))}
    </ToggleGroup>
  );
}

export { ThemeSwitcher };
