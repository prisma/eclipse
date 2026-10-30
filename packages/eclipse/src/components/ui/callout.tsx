import { CircleAlert, CircleCheck, Info } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { Alert } from "@/components/ui/alert";
import type { AlertVariant } from "@/components/ui/alert";
import { Loader } from "@/components/ui/loader";
import { cn } from "@/lib/utils";

export type CalloutVariant = "positive" | "negative" | "info" | "loading";

export type CalloutProps = Omit<ComponentProps<"div">, "title"> & {
  variant: CalloutVariant;
  /** Replaces the variant's default icon. */
  icon?: ReactNode;
  /** Rendered at the end of the row, for example a button. */
  action?: ReactNode;
};

const alertVariants: Record<CalloutVariant, AlertVariant> = {
  info: "default",
  loading: "default",
  negative: "destructive",
  positive: "success",
};

const defaultIcons: Record<CalloutVariant, ReactNode> = {
  info: <Info aria-hidden />,
  loading: <Loader color="gray" size="xs" />,
  negative: <CircleAlert aria-hidden />,
  positive: <CircleCheck aria-hidden />,
};

/** A one-line status message with an icon and an optional action. */
export function Callout({
  variant,
  icon,
  action,
  className,
  children,
  ...props
}: CalloutProps) {
  return (
    <Alert
      className={cn(
        variant === "loading" && "bg-muted text-muted-foreground",
        className
      )}
      data-slot="callout"
      icon={icon ?? defaultIcons[variant]}
      variant={alertVariants[variant]}
      {...props}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="font-medium text-sm">{children}</div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </Alert>
  );
}
