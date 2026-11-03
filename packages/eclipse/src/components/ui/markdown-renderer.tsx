import { Children, isValidElement } from "react";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { CodeBlock } from "@/components/ui/code";
import type { CodeBlockProps } from "@/components/ui/code";
import { cn } from "@/lib/utils";

export interface MarkdownRendererProps {
  children: string;
  /** Rendered right after the first h1, for example a status badge. */
  afterFirstHeading?: ReactNode;
  /**
   * Renders the h1 as a labeled section: this label as the heading, and the
   * h1 text below it as body copy.
   */
  h1Label?: string;
  className?: string;
}

// Tailwind's preflight already resets margins, list styles and borders, so
// only the spacing and typography Markdown needs are set here. Lists draw
// their markers with ::before because ::marker misaligns when react-markdown
// wraps loose list items in <p>.
const markdownClasses = [
  "text-base text-foreground",
  "[&_:is(h1,h2,h3,h4,h5,h6)]:mt-6 [&_:is(h1,h2,h3,h4,h5,h6)]:mb-3 [&_:is(h1,h2,h3,h4,h5,h6)]:text-foreground [&_:is(h1,h2,h3):first-child]:mt-0",
  "[&_h1]:font-bold [&_h1]:text-lg",
  "[&_:is(h2,h3,h4,h5,h6)]:font-medium [&_:is(h2,h3,h4,h5,h6)]:leading-[1.3] [&_:is(h2,h3)]:text-base [&_:is(h4,h5,h6)]:text-sm",
  "[&_p]:mb-3 [&_p:last-child]:mb-0",
  "[&_:is(ul,ol)]:mb-3 [&_li]:relative [&_li+li]:mt-1 [&_li>p]:mb-0",
  "[&_ul>li]:pl-5 [&_ul>li]:before:absolute [&_ul>li]:before:top-0 [&_ul>li]:before:left-1 [&_ul>li]:before:text-muted-foreground [&_ul>li]:before:content-['•']",
  "[&_ol]:[counter-reset:ol-item] [&_ol>li]:pl-7 [&_ol>li]:[counter-increment:ol-item] [&_ol>li]:before:absolute [&_ol>li]:before:top-0 [&_ol>li]:before:left-0 [&_ol>li]:before:text-muted-foreground [&_ol>li]:before:tabular-nums [&_ol>li]:before:content-[counter(ol-item)'.']",
  "[&_li>:is(ul,ol)]:mt-1 [&_li>:is(ul,ol)]:mb-0 [&_li>:is(ul,ol)]:pl-5",
  "[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:border [&_:not(pre)>code]:border-border-weak [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.25 [&_:not(pre)>code]:py-0.25 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-foreground [&_:not(pre)>code]:text-sm",
  "[&_table]:mb-3 [&_table]:w-full [&_table]:border-collapse [&_thead]:border-border [&_thead]:border-b-2",
  "[&_:is(th,td)]:px-3 [&_:is(th,td)]:py-1.5 [&_th]:text-left [&_th]:font-semibold",
  "[&_td]:border-border-weak [&_td]:border-b [&_td]:align-top [&_tbody_tr:last-child_td]:border-b-0 [&_tbody_tr:nth-child(even)]:bg-muted",
  "[&_blockquote]:mb-3 [&_blockquote]:border-border [&_blockquote]:border-l-3 [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground",
  "[&_hr]:my-6 [&_hr]:border-border",
  "[&_strong]:font-medium [&_em]:italic",
].join(" ");

function mapLanguage(lang: string | undefined): CodeBlockProps["language"] {
  switch (lang) {
    case "sql":
    case "tsx": {
      return lang;
    }
    case "ts":
    case "typescript": {
      return "ts";
    }
    case "sh":
    case "bash":
    case "shell": {
      return "sh";
    }
    default: {
      return "none";
    }
  }
}

const baseComponents: Components = {
  // Links keep their text but lose the href, so untrusted content cannot navigate away.
  a: ({ children }) => <span>{children}</span>,
  pre: ({ children }) => {
    const [code] = Children.toArray(children);
    const codeProps = isValidElement<{
      className?: string;
      children?: ReactNode;
    }>(code)
      ? code.props
      : {};
    const lang = /language-(\w+)/.exec(codeProps.className ?? "")?.[1];

    return (
      <div className="mb-3">
        <CodeBlock language={mapLanguage(lang)}>
          {String(codeProps.children ?? "").replace(/\n$/, "")}
        </CodeBlock>
      </div>
    );
  },
};

function headingComponent(
  afterFirstHeading: ReactNode,
  h1Label: string | undefined
): Components["h1"] {
  if (h1Label) {
    return ({ children }) => (
      <>
        <div className="flex flex-col gap-1">
          <h1 className="m-0!">{h1Label}</h1>
          <p className="m-0!">{children}</p>
        </div>
        {afterFirstHeading}
      </>
    );
  }

  return ({ children }) => (
    <>
      <h1>{children}</h1>
      {afterFirstHeading}
    </>
  );
}

/** Renders GitHub-flavored Markdown, such as generated analysis text, with Eclipse typography. */
export function MarkdownRenderer({
  children,
  afterFirstHeading,
  h1Label,
  className,
}: MarkdownRendererProps) {
  const components: Components =
    h1Label || afterFirstHeading
      ? { ...baseComponents, h1: headingComponent(afterFirstHeading, h1Label) }
      : baseComponents;

  return (
    <div
      className={cn(markdownClasses, className)}
      data-slot="markdown-renderer"
    >
      <ReactMarkdown components={components} remarkPlugins={[remarkGfm]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
