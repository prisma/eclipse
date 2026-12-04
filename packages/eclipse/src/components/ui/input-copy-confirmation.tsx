"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { ButtonVariant } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface TextInputWithActionProps extends Omit<
  ComponentProps<typeof Field>,
  "children" | "defaultValue" | "disabled" | "id" | "label" | "value"
> {
  id?: string;
  label: ReactNode;
  defaultValue?: string;
  /** Once set, the input shows a copy button and the confirmation button replaces the action. */
  value?: string;
  /** Shown under the input while `value` is set. */
  description?: ReactNode;
  /** Shown next to `defaultValue` until a `value` arrives, for example "Regenerate". */
  actionButton?: {
    text: ReactNode;
    onClick?: () => void;
    variant?: ButtonVariant;
    loading?: boolean;
  };
  /** Shown once `value` is set; turns into a check mark after the click. */
  confirmationButton?: {
    text: string;
    onClick?: () => void;
    variant?: ButtonVariant;
  };
  copyTimeout?: number;
  disabled?: boolean;
  readOnly?: boolean;
}

/**
 * A read-only value with a copy button and a follow-up action, for secrets
 * that are shown once and must be copied before the person moves on.
 */
export function TextInputWithActionAndConfirmation({
  id,
  className,
  actionButton,
  label,
  defaultValue,
  value,
  description,
  confirmationButton,
  copyTimeout = 2000,
  disabled = false,
  readOnly = false,
  ...props
}: TextInputWithActionProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const [confirmed, setConfirmed] = useState(false);

  return (
    <Field
      className={cn("gap-1", className)}
      data-slot="input-copy-confirmation"
      {...props}
    >
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <div className="flex w-full items-center gap-2">
        <div className="relative flex-1">
          <Input
            aria-describedby={description && value ? descriptionId : undefined}
            className="h-8 pr-10"
            defaultValue={defaultValue}
            disabled={disabled}
            id={inputId}
            // Remount when a value arrives so the input never switches from uncontrolled to controlled.
            key={value === undefined ? "default" : "value"}
            readOnly={readOnly}
            value={value}
          />
          {value ? (
            <div className="absolute inset-y-0 right-1 flex items-center">
              <CopyButton timeout={copyTimeout} value={value} />
            </div>
          ) : null}
        </div>
        {value && confirmationButton ? (
          <Button
            aria-label={confirmationButton.text}
            onClick={() => {
              setConfirmed(true);
              confirmationButton.onClick?.();
            }}
            type="button"
            variant={confirmationButton.variant ?? "default"}
          >
            <span aria-hidden className="invisible">
              {confirmationButton.text}
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              {confirmed ? (
                <Check aria-hidden className="size-4" />
              ) : (
                confirmationButton.text
              )}
            </span>
          </Button>
        ) : null}
        {!(value && confirmationButton) && defaultValue && actionButton ? (
          <Button
            loading={actionButton.loading}
            onClick={actionButton.onClick}
            type="button"
            variant={actionButton.variant ?? "default"}
          >
            {actionButton.text}
          </Button>
        ) : null}
      </div>
      {description && value ? (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      ) : null}
    </Field>
  );
}
