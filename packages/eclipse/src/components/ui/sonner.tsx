"use client";

import { CircleAlert, CircleCheck, Info, LoaderCircle } from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";
import type { ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      closeButton
      duration={4000}
      icons={{
        error: <CircleAlert className="size-4" />,
        info: <Info className="size-4" />,
        loading: <LoaderCircle className="size-4 animate-spin" />,
        success: <CircleCheck className="size-4" />,
        warning: <CircleAlert className="size-4" />,
      }}
      position="top-right"
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      toastOptions={{
        classNames: {
          closeButton:
            "border border-border bg-popover text-popover-foreground",
          description: "text-muted-foreground",
          title: "font-medium",
          toast:
            "flex w-full items-center gap-3 rounded-md border border-border bg-popover p-4 text-popover-foreground text-sm shadow-md",
        },
        unstyled: true,
      }}
      {...props}
    />
  );
}

export { Toaster };
