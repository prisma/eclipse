"use client";

import { TextInputWithActionAndConfirmation } from "eclipse/components/ui/input-copy-confirmation";
import { useState } from "react";

export const InputCopyConfirmationExample = () => {
  const [value, setValue] = useState<string>();
  const [loading, setLoading] = useState(false);

  return (
    <div className="w-full max-w-md">
      <TextInputWithActionAndConfirmation
        actionButton={{
          loading,
          onClick: () => {
            setLoading(true);
            setTimeout(() => {
              setValue("key_4f9c2a7e1b8d3f60");
              setLoading(false);
            }, 800);
          },
          text: "Generate key",
        }}
        confirmationButton={{ text: "I copied it" }}
        defaultValue="No key yet"
        description="Copy the key now. You will not see it again."
        label="API key"
        readOnly
        value={value}
      />
    </div>
  );
};
