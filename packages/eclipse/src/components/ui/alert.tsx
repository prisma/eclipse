import { cva } from "class-variance-authority";
import { XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type AlertVariant = "default" | "destructive" | "success" | "warning";

export const alertVariants = cva(
  "flex w-full items-start gap-3 rounded-md p-4 text-sm",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default: "bg-primary/10 text-primary",
        destructive: "bg-destructive/10 text-destructive",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-warning",
      },
    },
  }
);

type AlertCloseButtonProps =
  | {
      withCloseButton?: false;
      onClose?: never;
    }
  | {
      withCloseButton: true;
      onClose: () => void;
    };

export type AlertProps = Omit<ComponentProps<"div">, "title"> & {
  variant?: AlertVariant;
  icon?: ReactNode;
  title?: ReactNode;
} & AlertCloseButtonProps;

export function Alert({
  variant = "default",
  icon,
  title,
  withCloseButton,
  onClose,
  className,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      data-variant={variant}
      role="alert"
      {...props}
    >
      {icon ? (
        <span className="mt-0.5 shrink-0 leading-none [&_svg]:size-4">
          {icon}
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        {title ? <div className="font-medium">{title}</div> : null}
        {children ? (
          <div className={cn(title && "mt-1", "text-foreground")}>
            {children}
          </div>
        ) : null}
      </div>
      {withCloseButton ? (
        <button
          aria-label="Close"
          className="shrink-0 cursor-pointer rounded-sm p-0.5 text-inherit outline-none hover:bg-current/10 focus-visible:ring-2 focus-visible:ring-ring/50"
          onClick={onClose}
          type="button"
        >
          <XIcon aria-hidden className="size-4" />
        </button>
      ) : null}
    </div>
  );
}
