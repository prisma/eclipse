"use client";

import { Button } from "eclipse/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
} from "eclipse/components/ui/dialog";
import { useState } from "react";

export const DialogControlledExample = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Edit name
      </Button>
      <Dialog disablePointerDismissal onOpenChange={setOpen} open={open}>
        <DialogContent showCloseButton={false}>
          <DialogBody
            footer={
              <>
                <Button onClick={() => setOpen(false)} variant="ghost">
                  Cancel
                </Button>
                <Button onClick={() => setOpen(false)}>Save</Button>
              </>
            }
            onClose={() => setOpen(false)}
            title="Edit name"
          >
            <p className="text-muted-foreground text-sm">
              Clicking outside does not close this dialog. Use Escape, the close
              button or one of the actions.
            </p>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </>
  );
};
