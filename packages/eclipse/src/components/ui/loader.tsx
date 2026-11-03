import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";

export type LoaderSize = "xs" | "sm" | "md" | "lg" | "xl";

export type LoaderColor = "primary" | "gray" | "white";

export const loaderVariants = cva(
  "inline-block animate-spin rounded-full border-current border-l-transparent border-solid align-middle",
  {
    defaultVariants: {
      color: "primary",
      size: "md",
    },
    variants: {
      color: {
        gray: "text-muted-foreground",
        primary: "text-primary",
        white: "text-primary-foreground",
      },
      size: {
        lg: "size-11 border-4",
        md: "size-9 border-4",
        sm: "size-5.5 border-2",
        xl: "size-14.5 border-4",
        xs: "size-4.5 border-2",
      },
    },
  }
);

export type LoaderProps = Omit<ComponentProps<"span">, "color"> & {
  size?: LoaderSize;
  color?: LoaderColor;
};

/** Spinner. Decorative; pair it with visible or screen-reader text. */
export function Loader({
  size = "md",
  color = "primary",
  className,
  ...props
}: LoaderProps) {
  return (
    <span
      className={loaderVariants({ className, color, size })}
      data-slot="loader"
      role="presentation"
      {...props}
    />
  );
}
