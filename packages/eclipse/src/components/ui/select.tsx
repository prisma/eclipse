"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { useId, useMemo, useState } from "react";
import type { CSSProperties, ReactNode, Ref } from "react";

import { PortalRoot } from "@/components/ui/portal";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label?: string;
  disabled?: boolean;
}

export interface SelectRenderOptionInput {
  option: { value: string; label: string };
  checked: boolean;
}

export interface SelectProps {
  data: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  name?: string;
  id?: string;
  label?: ReactNode;
  description?: ReactNode;
  placeholder?: string;
  error?: ReactNode;
  "aria-describedby"?: string;
  "aria-label"?: string;
  required?: boolean;
  disabled?: boolean;
  /** Adds a text field above the options that filters them by label. */
  searchable?: boolean;
  leftSection?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Fixed trigger width in px. */
  width?: number;
  renderOption?: (input: SelectRenderOptionInput) => ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export function Select({
  data,
  value,
  defaultValue,
  onChange,
  name,
  id,
  label,
  description,
  placeholder,
  error,
  "aria-describedby": ariaDescribedBy,
  "aria-label": ariaLabel,
  required,
  disabled,
  searchable,
  leftSection,
  className,
  style,
  width,
  renderOption,
  ref,
}: SelectProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const message = error ?? description;
  const messageId = message ? `${controlId}-message` : undefined;
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(" ");
  const [query, setQuery] = useState("");

  const items = useMemo(
    () =>
      data.map((option) => ({
        label: option.label ?? option.value,
        value: option.value,
      })),
    [data]
  );

  const needle = query.trim().toLowerCase();
  const visibleData =
    searchable && needle !== ""
      ? data.filter((option) =>
          (option.label ?? option.value).toLowerCase().includes(needle)
        )
      : data;

  return (
    <div
      className={cn("flex flex-col gap-1", className)}
      data-slot="select"
      style={style}
    >
      <SelectPrimitive.Root
        defaultValue={defaultValue}
        disabled={disabled}
        id={controlId}
        items={items}
        name={name}
        onOpenChange={(open) => {
          if (!open) {
            setQuery("");
          }
        }}
        onValueChange={(next) => onChange?.(next)}
        required={required}
        value={value}
      >
        {label ? (
          <SelectPrimitive.Label className="font-medium text-foreground text-sm">
            {label}
            {required ? (
              <span aria-hidden className="text-destructive">
                {" "}
                *
              </span>
            ) : null}
          </SelectPrimitive.Label>
        ) : null}
        <SelectPrimitive.Trigger
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? true : undefined}
          aria-label={ariaLabel}
          className={cn(
            "flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-background px-3 text-foreground text-sm outline-none transition-colors focus-visible:ring-2 data-disabled:cursor-not-allowed data-disabled:opacity-60",
            error
              ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/40"
              : "border-input focus-visible:border-ring focus-visible:ring-ring/40"
          )}
          data-slot="select-trigger"
          ref={ref}
          style={width ? { width } : undefined}
        >
          <span className="flex min-w-0 items-center gap-2">
            {leftSection ? (
              <span className="flex shrink-0 items-center text-muted-foreground">
                {leftSection}
              </span>
            ) : null}
            <SelectPrimitive.Value
              className="truncate"
              placeholder={placeholder}
            />
          </span>
          <SelectPrimitive.Icon className="flex shrink-0 text-muted-foreground">
            <ChevronDownIcon aria-hidden className="size-4" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal render={<PortalRoot />}>
          <SelectPrimitive.Positioner
            alignItemWithTrigger={false}
            className="z-50 outline-none"
            sideOffset={4}
          >
            <SelectPrimitive.Popup
              className="flex max-h-(--available-height) min-w-(--anchor-width) flex-col overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none"
              data-slot="select-content"
            >
              {searchable ? (
                <input
                  aria-label="Filter options"
                  className="mb-1 w-full rounded-sm border border-input bg-background px-2 py-1 text-foreground text-sm outline-none focus-visible:border-ring"
                  onChange={(event) => setQuery(event.currentTarget.value)}
                  // Keeps Select's typeahead and arrow-key handling from taking the keystrokes.
                  onKeyDown={(event) => event.stopPropagation()}
                  placeholder="Search..."
                  value={query}
                />
              ) : null}
              <SelectPrimitive.List className="min-h-0 overflow-y-auto">
                {visibleData.map((option) => {
                  const optionLabel = option.label ?? option.value;

                  return (
                    <SelectPrimitive.Item
                      className="relative flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-foreground text-sm outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50"
                      disabled={option.disabled}
                      key={option.value}
                      label={optionLabel}
                      value={option.value}
                    >
                      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center">
                        {renderOption
                          ? renderOption({
                              checked: (value ?? defaultValue) === option.value,
                              option: {
                                label: optionLabel,
                                value: option.value,
                              },
                            })
                          : optionLabel}
                      </SelectPrimitive.ItemText>
                      <SelectPrimitive.ItemIndicator className="flex shrink-0">
                        <CheckIcon aria-hidden className="size-4" />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  );
                })}
                {visibleData.length === 0 ? (
                  <div className="px-2 py-1.5 text-muted-foreground text-sm">
                    Nothing found
                  </div>
                ) : null}
              </SelectPrimitive.List>
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      {message ? (
        <p
          className={cn(
            "text-xs",
            error ? "text-destructive" : "text-muted-foreground"
          )}
          id={messageId}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
