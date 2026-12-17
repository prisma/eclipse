"use client";

import { Input } from "eclipse/components/ui/input";
import { useState } from "react";

import { Preview } from "@/components/docs-components";

const layout = "grid w-full max-w-72 gap-4";
const labelStyle = "grid min-w-0 gap-1.5 font-medium text-sm";
const initial = [
  { label: "Email", placeholder: "you@example.com", value: "" },
  { invalid: true, label: "Invalid", value: "ada.example.com" },
  { disabled: true, label: "Disabled", value: "ada@example.com" },
];

export const InputStates = () => {
  const [fields, setFields] = useState(initial);
  const examples = fields.map(
    ({ label, value, placeholder, invalid, disabled }) => {
      const props = [
        'type="email"',
        placeholder && `placeholder="${placeholder}"`,
        value && `defaultValue={${JSON.stringify(value)}}`,
        invalid && "aria-invalid",
        disabled && "disabled",
      ].filter(Boolean);
      return `      <label className="${labelStyle}">
        ${label}
        <Input className="font-normal" ${props.join(" ")} />
      </label>`;
    }
  );
  return (
    <Preview
      compact
      source={`import { Input } from "@/components/ui/input";

export default function Example() {
  return (
    <div className="${layout}">
${examples.join("\n")}
    </div>
  );
}`}
    >
      <div className={layout}>
        {fields.map(({ label, value, placeholder, invalid, disabled }) => (
          <label key={label} className={labelStyle}>
            {label}
            <Input
              aria-invalid={invalid}
              className="font-normal"
              disabled={disabled}
              onValueChange={(next) =>
                setFields((current) =>
                  current.map((field) =>
                    field.label === label ? { ...field, value: next } : field
                  )
                )
              }
              placeholder={placeholder}
              type="email"
              value={value}
            />
          </label>
        ))}
      </div>
    </Preview>
  );
};
