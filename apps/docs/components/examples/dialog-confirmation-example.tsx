"use client";

import { Button } from "eclipse/components/ui/button";
import { DialogConfirmField } from "eclipse/components/ui/dialog";
import { ConfirmationDialog } from "eclipse/components/ui/dialog-confirmation";
import { useState } from "react";

const PROJECT_NAME = "my-project";

export const ConfirmationDialogDestructiveExample = () => {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState("");

  const close = () => {
    setOpened(false);
    setTyped("");
  };

  return (
    <>
      <Button onClick={() => setOpened(true)} variant="destructive">
        Delete project
      </Button>
      <ConfirmationDialog
        actionDisabled={typed !== PROJECT_NAME}
        actionText="Delete project"
        actionVariant="destructive"
        description="This deletes the project and all of its data. You cannot undo it."
        onAction={close}
        onClose={close}
        opened={opened}
        title="Delete project"
      >
        <DialogConfirmField
          expectedValue={PROJECT_NAME}
          label="Project name"
          onChange={(event) => setTyped(event.target.value)}
          value={typed}
        />
      </ConfirmationDialog>
    </>
  );
};

export const ConfirmationDialogDefaultExample = () => {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <Button onClick={() => setOpened(true)} variant="outline">
        Publish changes
      </Button>
      <ConfirmationDialog
        actionText="Publish"
        onAction={() => setOpened(false)}
        onClose={() => setOpened(false)}
        opened={opened}
        title="Publish changes"
      >
        <p className="text-muted-foreground text-sm">
          Everyone with access sees the new version right away.
        </p>
      </ConfirmationDialog>
    </>
  );
};

export const ConfirmationDialogFormExample = () => {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <Button onClick={() => setOpened(true)} variant="outline">
        Rename project
      </Button>
      <ConfirmationDialog
        actionText="Rename"
        formId="rename-project-form"
        hideCancel
        onClose={() => setOpened(false)}
        opened={opened}
        size="lg"
        title="Rename project"
      >
        <form
          id="rename-project-form"
          onSubmit={(event) => {
            event.preventDefault();
            setOpened(false);
          }}
        >
          <DialogConfirmField
            defaultValue={PROJECT_NAME}
            label="New name"
            name="name"
          />
        </form>
      </ConfirmationDialog>
    </>
  );
};
