"use client";

import { Select } from "eclipse/components/ui/select";
import { useState } from "react";

const regions = [
  { label: "US East (N. Virginia)", value: "us-east-1" },
  { label: "EU Central (Frankfurt)", value: "eu-central-1" },
  { label: "AP Southeast (Singapore)", value: "ap-southeast-1" },
];

export const SelectRenderOptionExample = () => (
  <Select
    data={regions}
    defaultValue="us-east-1"
    label="Region"
    renderOption={({ option }) => (
      <span className="flex w-full items-center justify-between gap-3">
        <span>{option.label}</span>
        <span className="text-muted-foreground text-xs">{option.value}</span>
      </span>
    )}
    width={320}
  />
);

export const SelectControlledExample = () => {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <Select
        aria-label="Region"
        data={regions}
        onChange={setValue}
        placeholder="Pick a region"
        value={value}
        width={260}
      />
      <span className="text-muted-foreground text-xs">
        Value: {value ?? "none"}
      </span>
    </div>
  );
};
