import { defineConfig, defineDocs } from "fumadocs-mdx/config";

import { exampleSource } from "./lib/example-source";

interface MdNode {
  name?: string;
  lang?: string;
  depth?: number;
  value?: string;
  position?: { start: { offset?: number }; end: { offset?: number } };
  attributes?: { type: string; name: string; value: string }[];
  type: string;
  children?: MdNode[];
}

/**
 * MDX wraps text inside a JSX element in a paragraph when it sits on its own
 * line, which puts a `<p>` inside buttons and badges. Unwrap those paragraphs.
 */
const unwrapJsxParagraphs = (node: MdNode) => {
  if (!node.children) {
    return;
  }
  if (node.type === "mdxJsxFlowElement") {
    node.children = node.children.flatMap((child) =>
      child.type === "paragraph" ? (child.children ?? []) : [child]
    );
  }
  for (const child of node.children) {
    unwrapJsxParagraphs(child);
  }
};

const remarkUnwrapJsxParagraphs = () => unwrapJsxParagraphs;

const sourceAttribute = (value: string) => ({
  name: "source",
  type: "mdxJsxAttribute",
  value,
});

// Keep disclosures in the generated HTML so code and API details remain
// available to readers and tools without running client-side JavaScript.
const remarkExamples = () => async (tree: MdNode, file: { value: unknown }) => {
  const nodes = tree.children ?? [];
  const imports = nodes
    .filter((node) => node.type === "mdxjsEsm")
    .map((node) => node.value)
    .join("\n");
  for (const [index, node] of nodes.entries()) {
    if (node.type === "code" && node.lang === "tsx" && node.value) {
      nodes[index] = {
        attributes: [sourceAttribute(node.value)],
        children: [],
        name: "ExampleCode",
        type: "mdxJsxFlowElement",
      };
    }
    if (node.type !== "mdxJsxFlowElement" || node.name !== "Preview") {
      continue;
    }
    const children = node.children ?? [];
    const start = children[0]?.position?.start.offset;
    const end = children.at(-1)?.position?.end.offset;
    if (start === undefined || end === undefined) {
      throw new Error("Expected JSX inside Preview");
    }
    const source = await exampleSource(
      imports,
      String(file.value).slice(start, end),
      children.length === 1
    );
    node.attributes = [...(node.attributes ?? []), sourceAttribute(source)];
  }

  const props = nodes.findIndex(
    (node) =>
      node.type === "heading" &&
      node.depth === 2 &&
      node.children?.[0]?.value === "Props"
  );
  if (props !== -1) {
    const next = nodes.findIndex(
      (node, index) =>
        index > props && node.type === "heading" && (node.depth ?? 0) <= 2
    );
    const children = nodes.splice(
      props + 1,
      (next === -1 ? nodes.length : next) - props - 1
    );
    nodes[props] = {
      attributes: [],
      children,
      name: "PropsReference",
      type: "mdxJsxFlowElement",
    };
  }
};

export const docs = defineDocs({
  dir: "content/docs",
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkUnwrapJsxParagraphs, remarkExamples],
  },
});
