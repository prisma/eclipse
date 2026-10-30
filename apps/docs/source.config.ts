import { defineConfig, defineDocs } from "fumadocs-mdx/config";

interface MdNode {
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

export const docs = defineDocs({
  dir: "content/docs",
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkUnwrapJsxParagraphs],
  },
});
