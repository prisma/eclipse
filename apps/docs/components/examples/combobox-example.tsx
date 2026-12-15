"use client";

import { Combobox } from "eclipse/components/ui/combobox";
import { useState } from "react";

const cities = [
  { label: "Frankfurt", value: "fra" },
  { label: "London", value: "lhr" },
  { disabled: true, label: "New York", value: "nyc" },
  { label: "Singapore", value: "sin" },
];

export const ComboboxExample = ({ loading = false }: { loading?: boolean }) => {
  const [city, setCity] = useState<string | null>(null);
  return (
    <div className="w-64 max-w-full">
      <Combobox
        aria-label="Region"
        data={cities}
        loading={loading}
        onChange={setCity}
        placeholder="Choose a region"
        searchPlaceholder="Search regions"
        value={city}
      />
    </div>
  );
};
