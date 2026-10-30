"use client";

import { Button } from "eclipse/components/ui/button";
import { toast } from "sonner";

export const SonnerExample = () => (
  <>
    <Button onClick={() => toast("Changes saved")} variant="outline">
      Default
    </Button>
    <Button
      onClick={() =>
        toast.success("Project created", {
          description: "You can invite your team now.",
        })
      }
      variant="outline"
    >
      Success
    </Button>
    <Button
      onClick={() => toast.info("A new version is available")}
      variant="outline"
    >
      Info
    </Button>
    <Button
      onClick={() => toast.warning("Your session expires in 5 minutes")}
      variant="outline"
    >
      Warning
    </Button>
    <Button
      onClick={() => toast.error("Could not save changes")}
      variant="outline"
    >
      Error
    </Button>
    <Button onClick={() => toast.loading("Uploading…")} variant="outline">
      Loading
    </Button>
  </>
);
