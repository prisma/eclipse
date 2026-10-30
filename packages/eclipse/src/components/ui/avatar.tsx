import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export type AvatarSize = "sm" | "md" | "lg";

const sizeClasses: Record<AvatarSize, string> = {
  lg: "size-10 text-sm",
  md: "size-7.5 text-xs",
  sm: "size-5.5 text-2xs",
};

export type AvatarProps = Omit<ComponentProps<"span">, "children"> & {
  initials: string;
  size?: AvatarSize;
};

/** Round initials badge for a person or team. */
export function Avatar({
  initials,
  size = "md",
  className,
  ...props
}: AvatarProps) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full border border-foreground/12 bg-foreground/3 font-medium text-foreground",
        sizeClasses[size],
        className
      )}
      data-size={size}
      data-slot="avatar"
      {...props}
    >
      {initials}
    </span>
  );
}
