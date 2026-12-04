import type { ComponentProps, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogBody, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type ConfirmationDialogProps = {
  actionVariant?: "default" | "destructive";
  /** Keep the action disabled until the person has confirmed, for example by typing the resource name. */
  actionDisabled?: boolean;
  actionText: ReactNode;
  cancelText?: ReactNode;
  children: ReactNode;
  hideCancel?: boolean;
  isLoading?: boolean;
  onClose: () => void;
  opened: boolean;
  title: ReactNode;
  description?: ReactNode;
  size?: "md" | "lg";
} & Omit<
  ComponentProps<typeof DialogContent>,
  "children" | "title" | "showCloseButton"
> &
  (
    | {
        /** The action button submits this form, which should be in `children`. */
        formId: string;
        onAction?: never;
      }
    | {
        formId?: never;
        onAction: () => void;
      }
  );

/** A dialog that asks the person to confirm an action, with cancel and action buttons. */
export function ConfirmationDialog({
  actionVariant = "default",
  actionDisabled,
  actionText,
  cancelText = "Cancel",
  children,
  hideCancel = false,
  formId,
  isLoading = false,
  onAction,
  onClose,
  opened,
  title,
  description,
  size = "md",
  ...props
}: ConfirmationDialogProps) {
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
      open={opened}
    >
      <DialogContent showCloseButton={false} {...props}>
        <DialogBody
          description={description}
          footer={
            <div
              className={cn(
                "flex w-full gap-2",
                hideCancel ? "justify-end" : "justify-between"
              )}
            >
              {hideCancel ? null : (
                <Button onClick={onClose} type="button" variant="ghost">
                  {cancelText}
                </Button>
              )}
              <Button
                disabled={actionDisabled}
                loading={isLoading}
                type="submit"
                variant={actionVariant}
                {...(formId ? { form: formId } : { onClick: onAction })}
              >
                {actionText}
              </Button>
            </div>
          }
          size={size === "lg" ? "large" : "default"}
          title={title}
          tone={actionVariant === "destructive" ? "destructive" : "default"}
        >
          {children}
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
