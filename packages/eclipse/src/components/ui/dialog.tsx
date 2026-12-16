"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { PortalRoot } from "@/components/ui/portal";
import { cn } from "@/lib/utils";

function Dialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  return (
    <DialogPrimitive.Portal
      render={<PortalRoot />}
      data-slot="dialog-portal"
      {...props}
    />
  );
}

function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogCloseButton({
  className,
  ...props
}: DialogPrimitive.Close.Props) {
  return (
    <DialogPrimitive.Close
      aria-label="Close"
      className={cn(
        "inline-grid size-7 flex-none cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring/50 focus-visible:outline-offset-2",
        className
      )}
      data-slot="dialog-close-button"
      {...props}
    >
      <XIcon aria-hidden className="size-3.5" />
    </DialogPrimitive.Close>
  );
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      className={cn(
        "fixed inset-0 z-50 bg-(--overlay-backdrop-weak) backdrop-blur-(--blur-background-lower)",
        className
      )}
      data-slot="dialog-overlay"
      {...props}
    />
  );
}

type DialogContentProps = DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  overlayClassName?: string;
  portalContainer?: DialogPrimitive.Portal.Props["container"];
};

/**
 * A centered popup with no surface styles of its own; wrap the content in
 * `DialogBody` or style it through `className`.
 */
function DialogContent({
  className,
  overlayClassName,
  children,
  showCloseButton = true,
  portalContainer,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal container={portalContainer}>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Popup
        className={cn(
          "fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 outline-none",
          className
        )}
        data-slot="dialog-content"
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogCloseButton className="absolute top-4 right-4" />
        ) : null}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-none items-start justify-between gap-4 px-7 pt-6 pb-1 text-left",
        className
      )}
      data-slot="dialog-header"
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-none items-center justify-end gap-2 px-7 pt-3.5 pb-5.5",
        className
      )}
      data-slot="dialog-footer"
      {...props}
    />
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      className={cn("m-0 font-semibold text-base text-foreground", className)}
      data-slot="dialog-title"
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      className={cn("m-0 text-muted-foreground text-sm", className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}

interface DialogBodyProps {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Shows a close button in the header. It closes through the root `onOpenChange`. */
  showCloseButton?: boolean;
  closeButtonClassName?: string;
  className?: string;
  size?: "default" | "large";
  tone?: "default" | "destructive";
}

/** The standard dialog surface: header, scrolling content and footer. */
function DialogBody({
  title,
  description,
  children,
  footer,
  showCloseButton = false,
  closeButtonClassName,
  className,
  size = "default",
  tone = "default",
}: DialogBodyProps) {
  return (
    <div
      className={cn(
        "flex max-h-[90dvh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-lg border border-border-weak bg-popover text-popover-foreground shadow-lg",
        size === "large" ? "max-w-125" : "max-w-115",
        tone === "destructive" && "border-destructive/20",
        className
      )}
      data-slot="dialog-body"
    >
      <DialogHeader>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <DialogTitle>{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </div>
        {showCloseButton ? (
          <DialogCloseButton className={closeButtonClassName} />
        ) : null}
      </DialogHeader>
      <div className="min-h-0 flex-1 overflow-auto px-7 pt-4 pb-2">
        {children}
      </div>
      {footer ? <DialogFooter>{footer}</DialogFooter> : null}
    </div>
  );
}

type DialogConfirmFieldProps = ComponentProps<"input"> & {
  label: ReactNode;
  /** The text the person must type; shown as help text when `helperText` is not set. */
  expectedValue?: string;
  helperText?: ReactNode;
};

function DialogConfirmField({
  label,
  expectedValue,
  helperText,
  className,
  id,
  "aria-describedby": ariaDescribedBy,
  ...props
}: DialogConfirmFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpText = helperText ?? expectedValue;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const describedBy = [ariaDescribedBy, helpId].filter(Boolean).join(" ");

  return (
    <label
      className="flex w-full flex-col gap-2"
      data-slot="dialog-confirm-field"
      htmlFor={inputId}
    >
      <span className="font-medium text-foreground text-sm">{label}</span>
      <Input
        aria-describedby={describedBy || undefined}
        autoComplete="off"
        className={cn("h-9.5 rounded-md px-3", className)}
        id={inputId}
        {...props}
      />
      {helpText ? (
        <span className="text-muted-foreground text-xs" id={helpId}>
          {helperText ?? `Type "${expectedValue}" to confirm.`}
        </span>
      ) : null}
    </label>
  );
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogConfirmField,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
export type { DialogBodyProps, DialogConfirmFieldProps, DialogContentProps };
