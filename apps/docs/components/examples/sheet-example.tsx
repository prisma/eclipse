"use client";

import { Button } from "eclipse/components/ui/button";
import { DockedSheet } from "eclipse/components/ui/sheet";
import { useState } from "react";
import type { ComponentProps } from "react";

export const DockedSheetExample = (
  props: Partial<ComponentProps<typeof DockedSheet>>
) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open notes
      </Button>
      <DockedSheet
        description="Notes stay open while you work on the page."
        footer={
          <>
            <Button onClick={() => setOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </>
        }
        onClose={() => setOpen(false)}
        open={open}
        title="Notes"
        {...props}
      >
        <p className="text-muted-foreground text-sm">
          The page beside this sheet stays usable. Press Escape or the close
          button to close it.
        </p>
      </DockedSheet>
    </>
  );
};
