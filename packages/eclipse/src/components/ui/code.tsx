"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import { useMemo } from "react";
import type { ComponentProps, ReactNode } from "react";

import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

const codeVariants = cva("font-mono slashed-zero", {
  defaultVariants: {
    display: "inline",
  },
  variants: {
    display: {
      block:
        "block whitespace-pre-wrap break-words bg-transparent p-0 text-foreground text-sm leading-6",
      inline:
        "inline break-words rounded-sm bg-muted px-1 py-0.5 text-foreground text-sm leading-snug",
    },
  },
});

export type CodeProps = ComponentProps<"code"> & {
  block?: boolean;
};

function Code({ block = false, className, ...props }: CodeProps) {
  return (
    <code
      className={cn(
        codeVariants({ display: block ? "block" : "inline" }),
        className
      )}
      data-slot="code"
      {...props}
    />
  );
}

const codeBlockShellVariants = cva("w-full min-w-0", {
  defaultVariants: {
    variant: "standalone",
  },
  variants: {
    variant: {
      embedded: "overflow-hidden bg-muted/35",
      ghost: "bg-transparent",
      standalone:
        "overflow-hidden rounded-md border border-border bg-muted/35 shadow-sm",
    },
  },
});

const codeBlockBodyVariants = cva("bg-muted/35", {
  defaultVariants: {
    hasFooter: false,
    variant: "standalone",
  },
  variants: {
    hasFooter: {
      false: "",
      true: "rounded-b-none",
    },
    variant: {
      embedded: "rounded-none",
      ghost: "bg-transparent",
      standalone: "rounded-md",
    },
  },
});

const highlightClassNames = {
  primary: "font-bold text-primary",
  success: "font-bold text-success",
  warning: "font-bold text-warning",
};

const MAX_SINGLE_LINE_LENGTH = 160;

function formatCodeBlockText({
  children,
  highlightPattern,
  lineClamp,
  trimLeadingNewline,
}: {
  children: string;
  highlightPattern?: string | RegExp;
  lineClamp?: number;
  trimLeadingNewline: boolean;
}) {
  const base = trimLeadingNewline ? children.replace(/^\n/, "") : children;
  const trimmed = base.replace(/\n+$/, "");

  if (typeof lineClamp !== "number" || lineClamp <= 0) {
    return trimmed;
  }

  if (trimmed.includes("\n")) {
    const lines = trimmed.split("\n");
    if (lines.length <= lineClamp) {
      return trimmed;
    }

    const visible = lines.slice(0, lineClamp);
    visible[visible.length - 1] = `${visible.at(-1)}…`;
    return visible.join("\n");
  }

  if (trimmed.length <= MAX_SINGLE_LINE_LENGTH) {
    return trimmed;
  }

  const matchStart =
    typeof highlightPattern === "string"
      ? trimmed.indexOf(highlightPattern)
      : -1;

  if (typeof highlightPattern !== "string" || matchStart === -1) {
    return `${trimmed.slice(0, MAX_SINGLE_LINE_LENGTH - 1)}…`;
  }

  // Keep the highlighted match visible, centered in the clamped window.
  const matchEnd = matchStart + highlightPattern.length;
  const remaining = Math.max(
    MAX_SINGLE_LINE_LENGTH - highlightPattern.length,
    0
  );
  const prefixLength = Math.min(matchStart, Math.floor(remaining / 2));
  const suffixLength = Math.min(
    trimmed.length - matchEnd,
    remaining - prefixLength
  );
  const start = Math.max(matchStart - prefixLength, 0);
  const end = Math.min(matchEnd + suffixLength, trimmed.length);

  return `${start > 0 ? "…" : ""}${trimmed.slice(start, end)}${
    end < trimmed.length ? "…" : ""
  }`;
}

function renderHighlightedText(
  text: string,
  pattern: string | RegExp,
  highlightClassName: string
) {
  const regex =
    typeof pattern === "string"
      ? new RegExp(pattern.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")
      : new RegExp(
          pattern.source,
          pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`
        );
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const index = match.index ?? 0;
    const [matched] = match;
    if (matched.length === 0) {
      continue;
    }

    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }

    parts.push(
      <span className={highlightClassName} key={`${index}-${matched}`}>
        {matched}
      </span>
    );
    lastIndex = index + matched.length;
  }

  if (lastIndex === 0) {
    return text;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export interface CodeBlockProps {
  children: string;
  language?: "tsx" | "ts" | "sh" | "sql" | "none";
  /** Shows at most this many lines, or 160 characters of a single line. */
  lineClamp?: number;
  /** Unselectable text before the code, such as a shell prompt. */
  prefix?: string;
  fileName?: string;
  className?: string;
  "data-testid"?: string;
  trimLeadingNewline?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  highlightPattern?: string | RegExp;
  highlightColor?: keyof typeof highlightClassNames;
  variant?: "standalone" | "embedded" | "ghost";
  onCopy?: () => void;
  /** Copied instead of `children`, for example without placeholder values. */
  copyValue?: string;
}

function CodeBlock({
  children,
  language = "none",
  lineClamp,
  prefix,
  fileName,
  className,
  "data-testid": testId,
  trimLeadingNewline = true,
  header,
  footer,
  highlightPattern,
  highlightColor = "primary",
  variant = "standalone",
  onCopy,
  copyValue,
}: CodeBlockProps) {
  const highlightedCode = useMemo(() => {
    const displayText = formatCodeBlockText({
      children,
      highlightPattern,
      lineClamp,
      trimLeadingNewline,
    });

    return highlightPattern
      ? renderHighlightedText(
          displayText,
          highlightPattern,
          highlightClassNames[highlightColor]
        )
      : displayText;
  }, [
    children,
    highlightPattern,
    highlightColor,
    lineClamp,
    trimLeadingNewline,
  ]);

  return (
    <div
      className={cn("w-full min-w-0", className)}
      data-slot="code-block"
      data-testid={testId}
    >
      {fileName ? (
        <div className="mb-1.5 flex items-center gap-1.5 text-muted-foreground text-xs">
          <span>{fileName}</span>
        </div>
      ) : null}

      <div className={codeBlockShellVariants({ variant })}>
        <div
          className={codeBlockBodyVariants({
            hasFooter: Boolean(footer),
            variant,
          })}
        >
          {header ? (
            <div className="border-border border-b p-3">{header}</div>
          ) : null}

          <div className="flex min-w-0 items-start gap-2">
            {prefix ? (
              <span className="shrink-0 select-none py-4 pl-4 font-mono text-muted-foreground text-sm leading-6">
                {prefix}
              </span>
            ) : null}

            <pre
              className={cn(
                "m-0 min-w-0 flex-1 overflow-x-auto py-4 text-left",
                prefix || variant === "ghost" ? "pl-0" : "pl-4",
                variant === "ghost" ? "pr-0" : "pr-2"
              )}
            >
              <Code block className={`language-${language}`}>
                {highlightedCode}
              </Code>
            </pre>

            <div
              className={cn(
                "shrink-0 py-3",
                variant === "ghost" ? "pr-0" : "pr-3"
              )}
            >
              <CopyButton
                className="size-8 [&_svg]:size-4"
                copiedLabel="Copied code"
                label="Copy code"
                onCopy={onCopy}
                value={copyValue ?? children}
              />
            </div>
          </div>
        </div>

        {footer ? (
          <div
            className={cn(
              "border-border border-t p-4",
              variant === "embedded" && "border-t-0"
            )}
          >
            {typeof footer === "string" ? (
              <p className="m-0 text-muted-foreground text-xs">{footer}</p>
            ) : (
              footer
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export type CodeFile = Pick<
  CodeBlockProps,
  | "language"
  | "prefix"
  | "footer"
  | "highlightPattern"
  | "highlightColor"
  | "fileName"
  | "onCopy"
  | "copyValue"
> & {
  label: string;
  /** Defaults to `label`. */
  value?: string;
  code: string;
  disabled?: boolean;
};

export interface TabbedCodeBlockProps {
  files: CodeFile[];
  defaultFile?: string;
  value?: string;
  onChange?: (value: string | null) => void;
  headerRight?: ReactNode;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  keepMounted?: boolean;
  "data-testid"?: string;
  className?: string;
}

const tabSizeClassNames = {
  lg: "h-9 text-sm",
  md: "h-8 text-sm",
  sm: "h-7 text-xs",
};

/** Code blocks for several files or languages, one tab each. */
function TabbedCodeBlock({
  files,
  defaultFile,
  value,
  onChange,
  headerRight,
  size = "sm",
  fullWidth = false,
  keepMounted = true,
  className,
  "data-testid": testId,
}: TabbedCodeBlockProps) {
  const tabs = files.map((file) => ({
    ...file,
    value: file.value ?? file.label,
  }));

  return (
    <TabsPrimitive.Root
      className={cn(
        "w-full min-w-0 overflow-hidden rounded-md border border-border bg-muted/35 shadow-sm",
        className
      )}
      data-slot="tabbed-code-block"
      data-testid={testId}
      defaultValue={defaultFile ?? tabs[0]?.value}
      onValueChange={onChange}
      value={value}
    >
      <div className="flex min-w-0 items-center border-border border-b px-2 py-1.5">
        <TabsPrimitive.List
          aria-label="Code files"
          className={cn(
            "flex min-w-0 flex-1 items-center gap-1",
            fullWidth && "w-full"
          )}
        >
          {tabs.map((tab) => (
            <TabsPrimitive.Tab
              className={cn(
                "inline-flex min-w-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:pointer-events-none data-active:bg-background data-active:text-foreground data-disabled:opacity-50 data-active:shadow-sm",
                tabSizeClassNames[size],
                fullWidth ? "flex-1" : "px-3"
              )}
              disabled={tab.disabled}
              key={tab.value}
              value={tab.value}
            >
              <span className="truncate">{tab.label}</span>
            </TabsPrimitive.Tab>
          ))}
        </TabsPrimitive.List>
        {headerRight ? (
          <div className="ml-2 flex shrink-0 items-center gap-2">
            {headerRight}
          </div>
        ) : null}
      </div>

      {tabs.map((tab) => (
        <TabsPrimitive.Panel
          keepMounted={keepMounted}
          key={tab.value}
          value={tab.value}
        >
          <CodeBlock
            copyValue={tab.copyValue}
            data-testid={testId ? `${testId}-${tab.value}` : undefined}
            fileName={tab.fileName}
            footer={tab.footer}
            highlightColor={tab.highlightColor}
            highlightPattern={tab.highlightPattern}
            language={tab.language}
            onCopy={tab.onCopy}
            prefix={tab.prefix}
            variant="embedded"
          >
            {tab.code}
          </CodeBlock>
        </TabsPrimitive.Panel>
      ))}
    </TabsPrimitive.Root>
  );
}

export { Code, CodeBlock, codeVariants, TabbedCodeBlock };
