"use client";

import {
  CheckIcon,
  ChevronDownIcon,
  SearchIcon,
  LoaderCircleIcon,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface ComboboxOption {
  value: string;
  /** Shown in the trigger and matched by the default filter. */
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps<T extends ComboboxOption> {
  /** Options may carry extra fields for `renderOption` and `renderValue`. */
  data: readonly T[];
  /** `null` shows the placeholder. */
  value: string | null;
  onChange: (value: string, option: T) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  /** Row content; may span several lines. Defaults to the label. */
  renderOption?: (input: { option: T; selected: boolean }) => ReactNode;
  /** Trigger content for the picked option. Defaults to the label. */
  renderValue?: (option: T) => ReactNode;
  /** Decides which options match the trimmed search text. Defaults to a case-insensitive label match. */
  filter?: (option: T, search: string) => boolean;
  loading?: boolean;
  emptyMessage?: ReactNode;
  /** A row under the list, such as a link for options that are missing. */
  footer?: ReactNode;
  leftSection?: ReactNode;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

function matchesLabel(option: ComboboxOption, search: string) {
  return option.label.toLocaleLowerCase().includes(search.toLocaleLowerCase());
}

/** The next option after `from` in the direction of `step` that is not disabled, wrapping at the ends; -1 when there is none. */
function nextEnabledIndex(
  options: readonly ComboboxOption[],
  from: number,
  step: 1 | -1
) {
  const start = from < 0 && step === -1 ? options.length : from;

  for (let offset = 1; offset <= options.length; offset += 1) {
    const index =
      (((start + step * offset) % options.length) + options.length) %
      options.length;

    if (!options[index]?.disabled) {
      return index;
    }
  }

  return -1;
}

/**
 * A searchable select: a Select-like trigger that opens a search box over a
 * list of options. Arrow keys move through the list, Enter picks, Escape
 * closes, and typing on the trigger opens it with that text in the search.
 */
export function Combobox<T extends ComboboxOption>({
  data,
  value,
  onChange,
  placeholder,
  searchPlaceholder = "Search",
  renderOption,
  renderValue,
  filter = matchesLabel,
  loading = false,
  emptyMessage = "No matches",
  footer,
  leftSection,
  disabled,
  id,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
}: ComboboxProps<T>) {
  const listboxId = useId();
  const activeRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const selected = data.find((option) => option.value === value) ?? null;
  const matchesFor = (text: string) =>
    text.trim() === ""
      ? data
      : data.filter((option) => filter(option, text.trim()));
  const matches = matchesFor(search);
  const activeOption = loading ? undefined : matches[activeIndex];
  const optionId = (index: number) => `${listboxId}-option-${index}`;

  useEffect(() => {
    if (open && activeOption) {
      activeRef.current?.scrollIntoView?.({ block: "nearest" });
    }
  }, [open, activeOption]);

  const openWithSearch = (text: string) => {
    const next = matchesFor(text);
    const selectedIndex = next.findIndex(
      (option) => option.value === value && !option.disabled
    );

    setSearch(text);
    setActiveIndex(
      text === "" && selectedIndex !== -1
        ? selectedIndex
        : nextEnabledIndex(next, -1, 1)
    );
    setOpen(true);
  };

  const pick = (option: T) => {
    if (disabled || loading || option.disabled) {
      return;
    }

    onChange(option.value, option);
    setOpen(false);
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (
      disabled ||
      open ||
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openWithSearch("");
    } else if (event.key.length === 1 && event.key !== " ") {
      event.preventDefault();
      openWithSearch(event.key);
    }
  };

  const onSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        nextEnabledIndex(
          matches,
          activeIndex,
          event.key === "ArrowDown" ? 1 : -1
        )
      );
    } else if (event.key === "Enter") {
      event.preventDefault();

      if (activeOption) {
        pick(activeOption);
      }
    }
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) {
          openWithSearch("");
        } else {
          setOpen(false);
        }
      }}
    >
      <PopoverTrigger
        data-slot="combobox-trigger"
        type="button"
        id={id}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        className="flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-foreground text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 data-disabled:cursor-not-allowed data-disabled:opacity-60"
        onKeyDown={onTriggerKeyDown}
      >
        <span className="flex min-w-0 items-center gap-2">
          {leftSection ? (
            <span className="flex shrink-0 items-center text-muted-foreground">
              {leftSection}
            </span>
          ) : null}
          {selected ? (
            <span className="min-w-0 truncate">
              {renderValue ? renderValue(selected) : selected.label}
            </span>
          ) : (
            <span className="truncate text-muted-foreground">
              {placeholder}
            </span>
          )}
        </span>
        <ChevronDownIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground"
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        aria-label={ariaLabel ?? searchPlaceholder}
        className="flex max-h-(--available-height) w-(--anchor-width) min-w-64 max-w-(--available-width) flex-col overflow-hidden p-0"
        initialFocus={searchRef}
      >
        <div className="flex items-center gap-2 border-border border-b px-3">
          <SearchIcon
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground"
          />
          <input
            ref={searchRef}
            role="combobox"
            aria-expanded
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              activeOption ? optionId(activeIndex) : undefined
            }
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
            value={search}
            className="h-10 w-full min-w-0 bg-transparent text-foreground text-sm outline-none placeholder:text-muted-foreground"
            onChange={(event) => {
              const text = event.currentTarget.value;

              setSearch(text);
              setActiveIndex(nextEnabledIndex(matchesFor(text), -1, 1));
            }}
            onKeyDown={onSearchKeyDown}
          />
        </div>
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel ?? searchPlaceholder}
          aria-busy={loading || undefined}
          className="min-h-0 max-h-72 overflow-y-auto p-1"
        >
          {loading && (
            <div className="flex items-center gap-2 px-2 py-2 text-muted-foreground text-sm">
              <LoaderCircleIcon aria-hidden className="size-4 animate-spin" />
              Loading
            </div>
          )}
          {!loading && matches.length === 0 && (
            <div className="px-2 py-2 text-muted-foreground text-sm">
              {emptyMessage}
            </div>
          )}
          {!loading &&
            matches.map((option, index) => {
              const isSelected = option.value === value;

              return (
                <button
                  type="button"
                  key={option.value}
                  id={optionId(index)}
                  ref={index === activeIndex ? activeRef : undefined}
                  role="option"
                  tabIndex={-1}
                  aria-selected={isSelected}
                  disabled={option.disabled}
                  aria-disabled={option.disabled || undefined}
                  data-active={index === activeIndex ? "" : undefined}
                  className="flex w-full cursor-pointer select-none border-0 bg-transparent text-left items-center gap-2 rounded-sm px-2 py-1.5 text-foreground text-sm data-active:bg-accent data-active:text-accent-foreground aria-disabled:cursor-default aria-disabled:opacity-50"
                  onPointerMove={() => {
                    if (!option.disabled && index !== activeIndex) {
                      setActiveIndex(index);
                    }
                  }}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => pick(option)}
                >
                  <span className="min-w-0 flex-1">
                    {renderOption ? (
                      renderOption({ option, selected: isSelected })
                    ) : (
                      <span className="block truncate">{option.label}</span>
                    )}
                  </span>
                  <CheckIcon
                    aria-hidden
                    className={cn(
                      "size-4 shrink-0",
                      isSelected ? undefined : "invisible"
                    )}
                  />
                </button>
              );
            })}
        </div>
        {footer ? (
          <div className="border-border border-t px-3 py-2 text-muted-foreground text-xs">
            {footer}
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}
