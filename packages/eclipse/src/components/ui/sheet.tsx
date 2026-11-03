import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

function Sheet(props: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal(props: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      className={cn(
        "fixed inset-0 z-50 bg-foreground/50 transition-opacity duration-500 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-300 motion-reduce:transition-none dark:bg-background/80",
        className
      )}
      data-slot="sheet-overlay"
      {...props}
    />
  );
}

function SheetCloseIcon() {
  return (
    <SheetPrimitive.Close className="absolute top-4 right-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
      <XIcon className="size-4" />
      <span className="sr-only">Close</span>
    </SheetPrimitive.Close>
  );
}

const sheetMotion =
  "transition-transform duration-500 ease-in-out data-ending-style:duration-300 motion-reduce:transition-none";

const sideClasses = {
  bottom:
    "inset-x-0 bottom-0 h-auto border-t data-ending-style:translate-y-full data-starting-style:translate-y-full",
  left: "inset-y-0 left-0 h-full w-3/4 border-r data-ending-style:-translate-x-full data-starting-style:-translate-x-full sm:max-w-155",
  right:
    "inset-y-0 right-0 h-full w-full border-l data-ending-style:translate-x-full data-starting-style:translate-x-full sm:max-w-155",
  top: "inset-x-0 top-0 h-auto border-b data-ending-style:-translate-y-full data-starting-style:-translate-y-full",
};

type SheetContentProps = SheetPrimitive.Popup.Props & {
  side?: keyof typeof sideClasses;
  showCloseButton?: boolean;
};

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-background shadow-lg outline-none",
          sheetMotion,
          sideClasses[side],
          className
        )}
        data-side={side}
        data-slot="sheet-content"
        {...props}
      >
        {children}
        {showCloseButton ? <SheetCloseIcon /> : null}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 p-4", className)}
      data-slot="sheet-header"
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      data-slot="sheet-footer"
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      className={cn("font-semibold text-foreground", className)}
      data-slot="sheet-title"
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="sheet-description"
      {...props}
    />
  );
}

interface DockedSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * A sheet docked at the left, below a 52px top bar, that leaves the page
 * beside it usable: no backdrop, and only Escape or ✕ close it.
 */
function DockedSheet({
  open,
  onClose,
  title,
  description,
  footer,
  children,
}: DockedSheetProps) {
  return (
    <Sheet
      disablePointerDismissal
      modal={false}
      onOpenChange={(next) => {
        if (!next) {
          onClose();
        }
      }}
      open={open}
    >
      <SheetPortal>
        <SheetPrimitive.Popup
          className={cn(
            "fixed top-13 bottom-2.5 left-2.5 z-50 flex w-full max-w-110 flex-col rounded-lg border border-border-weak bg-background text-foreground shadow-md outline-none data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
            sheetMotion
          )}
          data-side="left"
          data-slot="docked-sheet"
        >
          <SheetHeader className="gap-1 border-border border-b px-5 py-4 pr-12">
            <SheetTitle className="text-base">{title}</SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
            {children}
          </div>
          {footer ? (
            <SheetFooter className="mt-0 flex-row items-center justify-end gap-2 border-border border-t px-5 py-3">
              {footer}
            </SheetFooter>
          ) : null}
          <SheetCloseIcon />
        </SheetPrimitive.Popup>
      </SheetPortal>
    </Sheet>
  );
}

export {
  DockedSheet,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
};
export type { DockedSheetProps, SheetContentProps };
