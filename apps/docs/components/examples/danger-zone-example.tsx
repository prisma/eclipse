"use client";

import { Button } from "eclipse/components/ui/button";
import { DangerZone } from "eclipse/components/ui/danger-zone";
import { DialogConfirmField } from "eclipse/components/ui/dialog";
import { ConfirmationDialog } from "eclipse/components/ui/dialog-confirmation";
import { useState } from "react";

const PROJECT_NAME = "my-project";

type DangerousAction = "transfer" | "delete";

export const DangerZoneExample = () => {
  const [pending, setPending] = useState<DangerousAction | null>(null);
  const [typed, setTyped] = useState("");

  const close = () => {
    setPending(null);
    setTyped("");
  };

  const isDelete = pending === "delete";

  return (
    <div className="w-full max-w-2xl">
      <DangerZone
        items={[
          {
            action: (
              <Button
                onClick={() => setPending("transfer")}
                variant="destructive"
              >
                Transfer project
              </Button>
            ),
            description: "Move this project and its data to another team.",
            title: "Transfer project",
          },
          {
            action: (
              <Button
                onClick={() => setPending("delete")}
                variant="destructive"
              >
                Delete project
              </Button>
            ),
            description:
              "Permanently delete this project and all of its data. You cannot undo this.",
            title: "Delete project",
          },
        ]}
      />
      <ConfirmationDialog
        actionDisabled={typed !== PROJECT_NAME}
        actionText={isDelete ? "Delete project" : "Transfer project"}
        actionVariant="destructive"
        description={
          isDelete
            ? "This deletes the project and all of its data. You cannot undo it."
            : "The other team becomes the owner. You lose access unless they add you back."
        }
        onAction={close}
        onClose={close}
        opened={pending !== null}
        title={isDelete ? "Delete project" : "Transfer project"}
      >
        <DialogConfirmField
          expectedValue={PROJECT_NAME}
          label="Project name"
          onChange={(event) => setTyped(event.target.value)}
          value={typed}
        />
      </ConfirmationDialog>
    </div>
  );
};
