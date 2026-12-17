"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import { Database, FileCode2, Terminal } from "lucide-react";
import { useMemo } from "react";
import type { ComponentProps, ReactNode } from "react";
import bash from "refractor/bash";
import { refractor } from "refractor/core";
import sql from "refractor/sql";
import tsx from "refractor/tsx";

import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

refractor.register(bash);
refractor.register(sql);
refractor.register(tsx);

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
      embedded: "overflow-hidden bg-card",
      ghost: "bg-transparent",
      standalone:
        "overflow-hidden rounded-lg border border-border-weak bg-card",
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

// Resolve the palette against the nearest theme, including nested previews.
const componentStyle = "text-[color:light-dark(#14674c,#73e7c2)]";
const functionStyle = "text-[color:light-dark(#6d28bc,#c49bff)]";
const propertyStyle = "text-[color:light-dark(#8141bc,#cca3ff)]";
const literalStyle = "text-[color:light-dark(#145ac3,#87c3ff)]";

const syntaxStyles: Record<string, string> = {
  "attr-name": propertyStyle,
  "attr-value": literalStyle,
  boolean: literalStyle,
  builtin: componentStyle,
  "class-name": componentStyle,
  comment: "text-muted-foreground italic",
  function: functionStyle,
  keyword: "text-[color:light-dark(#bb2059,#ff84ac)]",
  number: literalStyle,
  operator: "text-muted-foreground",
  property: propertyStyle,
  punctuation: "text-muted-foreground",
  string: literalStyle,
  tag: componentStyle,
  variable: propertyStyle,
};

type SyntaxNodes = ReturnType<typeof refractor.highlight>["children"];

// Flatten nested tokens so a search match can span several syntax colors.
function* syntaxTokens(
  nodes: SyntaxNodes,
  parent?: string
): Generator<{ value: string; kind?: string }> {
  for (const node of nodes) {
    if (node.type === "text") {
      yield { kind: parent, value: node.value };
    } else if (node.type === "element") {
      const classes = node.properties.className;
      const kind = Array.isArray(classes)
        ? classes.find(
            (name): name is string =>
              typeof name === "string" && Object.hasOwn(syntaxStyles, name)
          )
        : undefined;
      yield* syntaxTokens(node.children, kind ?? parent);
    }
  }
}

function* findHighlights(text: string, pattern?: string | RegExp) {
  if (!pattern) {
    return;
  }
  const regex =
    typeof pattern === "string"
      ? new RegExp(pattern.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")
      : new RegExp(
          pattern.source,
          pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`
        );

  for (const match of text.matchAll(regex)) {
    if (match[0].length > 0) {
      yield { end: match.index + match[0].length, start: match.index };
    }
  }
}

function* styledTokens(
  text: string,
  language: NonNullable<CodeBlockProps["language"]>,
  pattern: string | RegExp | undefined,
  highlightClassName: string
) {
  const hasSyntax = language !== "none" && refractor.registered(language);

  const tokens = hasSyntax
    ? syntaxTokens(refractor.highlight(text, language).children)
    : [{ kind: undefined, value: text }];
  const matches = findHighlights(text, pattern);
  let match = matches.next().value;
  let offset = 0;
  for (const { value, kind } of tokens) {
    const end = offset + value.length;
    while (offset < end) {
      const marked = match && offset >= match.start;
      const next = match
        ? Math.min(end, marked ? match.end : match.start)
        : end;
      const content = text.slice(offset, next);
      const style = marked ? highlightClassName : kind && syntaxStyles[kind];
      yield { content, kind, style };
      offset = next;
      if (offset === match?.end) {
        match = matches.next().value;
      }
    }
  }
}

// Split after tokenization to preserve syntax and matches across line breaks.
function renderCode(
  text: string,
  language: NonNullable<CodeBlockProps["language"]>,
  pattern: string | RegExp | undefined,
  highlightClassName: string
) {
  const multiline = text.includes("\n");
  const lines: ReactNode[] = [];
  let line: ReactNode[] = [];
  let offset = 0;
  let start = 0;

  for (const { content, kind, style } of styledTokens(
    text,
    language,
    pattern,
    highlightClassName
  )) {
    for (const part of content.split(/(?<=\n)/)) {
      line.push(
        style ? (
          <span className={style} data-syntax={kind} key={offset}>
            {part}
          </span>
        ) : (
          part
        )
      );
      offset += part.length;
      if (multiline && (part.endsWith("\n") || offset === text.length)) {
        lines.push(
          <span
            key={start}
            className="relative block min-h-lh pl-9 hover:bg-muted/55 @md/code:pl-13"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 w-6 select-none text-right text-muted-foreground/80 text-xs leading-[inherit] before:content-[attr(data-line)] @md/code:w-8"
              data-line={lines.length + 1}
            />
            {line}
          </span>
        );
        line = [];
        start = offset;
      }
    }
  }

  return { code: multiline ? lines : line, multiline };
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

const fileIcons = {
  none: FileCode2,
  sh: Terminal,
  sql: Database,
  ts: FileCode2,
  tsx: FileCode2,
};

function FileIcon({ language = "none" }: Pick<CodeBlockProps, "language">) {
  const Icon = fileIcons[language];
  return <Icon aria-hidden="true" className="size-3.5 shrink-0" />;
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
  const { code, multiline } = useMemo(() => {
    const displayText = formatCodeBlockText({
      children,
      highlightPattern,
      lineClamp,
      trimLeadingNewline,
    });

    return renderCode(
      displayText,
      language,
      highlightPattern,
      highlightClassNames[highlightColor]
    );
  }, [
    children,
    highlightPattern,
    highlightColor,
    language,
    lineClamp,
    trimLeadingNewline,
  ]);

  return (
    <div
      className={cn("@container/code w-full min-w-0", className)}
      data-slot="code-block"
      data-testid={testId}
    >
      <div className={codeBlockShellVariants({ variant })}>
        {fileName ? (
          <div className="flex items-center gap-1.5 border-border-weak border-b px-4 py-2.5 font-medium text-muted-foreground text-xs">
            <FileIcon language={language} />
            <span className="truncate">{fileName}</span>
          </div>
        ) : null}

        {header ? (
          <div className="border-border-weak border-b p-3">{header}</div>
        ) : null}

        <div className="flex min-w-0 items-start gap-2">
          {prefix ? (
            <span className="shrink-0 select-none py-4 pl-4 font-mono text-muted-foreground text-sm leading-6 @max-md/code:text-xs @max-md/code:leading-5">
              {prefix}
            </span>
          ) : null}

          <pre
            className={cn(
              "m-0 min-w-0 flex-1 overflow-x-auto py-4 text-left",
              prefix || variant === "ghost" || multiline ? "pl-0" : "pl-4",
              variant === "ghost" ? "pr-0" : "pr-2"
            )}
          >
            <Code
              block
              className={`language-${language} @max-md/code:text-xs @max-md/code:leading-5`}
            >
              {code}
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

        {footer ? (
          <div
            className={cn(
              "border-border-weak border-t p-4",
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
        "@container/tabs w-full min-w-0 overflow-hidden rounded-lg border border-border-weak bg-card",
        className
      )}
      data-slot="tabbed-code-block"
      data-testid={testId}
      defaultValue={defaultFile ?? tabs[0]?.value}
      onValueChange={onChange}
      value={value}
    >
      <div className="flex min-w-0 items-center border-border-weak border-b px-2.5 py-2">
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
                "inline-flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border-0 bg-transparent font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:pointer-events-none data-active:bg-muted data-active:text-foreground data-disabled:opacity-50 data-active:[&_svg]:text-[color:light-dark(#5140b8,#c2adff)] @max-xs/tabs:[&_svg]:hidden",
                tabSizeClassNames[size],
                fullWidth ? "flex-1" : "px-1.5 @sm/tabs:px-2.5"
              )}
              disabled={tab.disabled}
              key={tab.value}
              value={tab.value}
            >
              <FileIcon language={tab.language} />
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
