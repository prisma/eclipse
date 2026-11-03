"use client";

import { Alert } from "eclipse/components/ui/alert";
import { Button } from "eclipse/components/ui/button";
import { Info } from "lucide-react";
import { useState } from "react";

export const AlertDismissibleExample = () => {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)} size="sm" variant="outline">
        Show alert
      </Button>
    );
  }

  return (
    <Alert
      icon={<Info />}
      onClose={() => setOpen(false)}
      title="New version available"
      withCloseButton
    >
      Reload the page to update.
    </Alert>
  );
};
