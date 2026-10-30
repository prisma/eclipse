"use client";

import { TextareaWithCounter } from "eclipse/components/ui/textarea-with-counter";
import { useState } from "react";

export const TextareaWithCounterExample = ({
  maxLength,
}: {
  maxLength?: number;
}) => {
  const [value, setValue] = useState("A short note.");

  return (
    <div className="w-full max-w-80">
      <TextareaWithCounter
        aria-label="Note"
        maxLength={maxLength}
        onChange={(event) => setValue(event.target.value)}
        value={value}
      />
    </div>
  );
};
