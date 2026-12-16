"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const modes = [
  { icon: Sun, label: "Light", value: "light" },
  { icon: null, label: "Mirrored", value: "system" },
  { icon: Moon, label: "Dark", value: "dark" },
] as const;

export const useDocsTheme = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return { setTheme, theme: mounted ? theme : "system" };
};

export const ThemePicker = () => {
  const { theme, setTheme } = useDocsTheme();
  const split = theme === "system";

  const select = async (value: (typeof modes)[number]["value"]) => {
    if (value === theme) {
      return;
    }
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(value);
      return;
    }

    // Reveal the next theme from the side that already matches it.
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(value));
    });
    try {
      await transition.ready;
    } catch {
      // A newer selection can skip a transition that hasn't started.
      return;
    }
    const fromRight =
      value === "dark" || (value === "system" && theme === "light");
    document.documentElement.animate(
      {
        clipPath: [
          fromRight ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
          "inset(0)",
        ],
      },
      {
        duration: 480,
        easing: "cubic-bezier(.22,.68,.2,1)",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  return (
    <fieldset
      aria-label="Theme"
      className="theme-picker absolute left-1/2 grid -translate-x-1/2 grid-cols-[1fr_auto_1fr] items-center rounded-lg border border-border bg-muted p-0.5"
    >
      {split && (
        <span
          aria-hidden
          className="dark pointer-events-none absolute -inset-y-px -right-px left-1/2 rounded-r-lg border border-border border-l-0 bg-muted"
        />
      )}
      {modes.map(({ icon: Icon, label, value }) => (
        <button
          aria-label={label}
          aria-pressed={theme === value}
          className={`${split && value === "dark" ? "dark" : ""} relative flex h-6 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 font-medium text-muted-foreground text-xs transition-colors hover:text-foreground focus-visible:outline-ring aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-hairline`}
          key={value}
          onClick={() => select(value)}
          title={value === "system" ? "Compare light and dark" : label}
          type="button"
        >
          {Icon && <Icon aria-hidden className="size-3.5" />}
          <span className={Icon ? "hidden sm:inline" : undefined}>{label}</span>
          {split && value === "system" && (
            <span
              aria-hidden
              className="dark pointer-events-none absolute inset-0 grid place-items-center rounded-md bg-card text-foreground shadow-hairline [clip-path:inset(-1px_-1px_-1px_50%)]"
            >
              {label}
            </span>
          )}
        </button>
      ))}
    </fieldset>
  );
};
