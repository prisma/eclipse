import { readFileSync } from "node:fs";
import { join } from "node:path";

import { format } from "oxfmt";
import {
  createSourceFile,
  isIdentifier,
  isJsxAttribute,
  isImportDeclaration,
  isNamedImports,
  isOmittedExpression,
  isPropertyAccessExpression,
  isStringLiteral,
  isVariableStatement,
  ScriptKind,
  ScriptTarget,
} from "typescript";
import type { BindingName, Node } from "typescript";

const examplePath = /^@\/components\/examples\/([\w-]+)$/;
const parse = (source: string) =>
  createSourceFile(
    "example.tsx",
    source,
    ScriptTarget.Latest,
    false,
    ScriptKind.TSX
  );

const collectNames = (node: Node, names: Set<string>) => {
  if (isPropertyAccessExpression(node)) {
    collectNames(node.expression, names);
    return;
  }
  if (isJsxAttribute(node)) {
    if (node.initializer) {
      collectNames(node.initializer, names);
    }
    return;
  }
  if (isIdentifier(node)) {
    names.add(node.text);
  }
  node.forEachChild((child) => collectNames(child, names));
};

const usesBinding = (name: BindingName, names: Set<string>): boolean => {
  if (isIdentifier(name)) {
    return names.has(name.text);
  }
  return name.elements.some(
    (element) =>
      !isOmittedExpression(element) && usesBinding(element.name, names)
  );
};

// Walk back from the example to the data and imports it uses. A single
// example file often contains several independent demos.
const setupFor = (source: string, names: Set<string>): string => {
  const file = parse(source);
  const lines: string[] = [];
  for (const statement of file.statements.toReversed()) {
    if (isVariableStatement(statement)) {
      const used = statement.declarationList.declarations.some(({ name }) =>
        usesBinding(name, names)
      );
      if (!used) {
        continue;
      }
    }
    if (
      !isImportDeclaration(statement) ||
      !isStringLiteral(statement.moduleSpecifier)
    ) {
      collectNames(statement, names);
      lines.unshift(statement.getText(file));
      continue;
    }
    const bindings = statement.importClause?.namedBindings;
    if (!(bindings && isNamedImports(bindings))) {
      lines.unshift(statement.getText(file));
      continue;
    }
    const used = bindings.elements.filter(({ name }) => names.has(name.text));
    if (!used.length) {
      continue;
    }
    const path = statement.moduleSpecifier.text;
    const example = examplePath.exec(path)?.[1];
    if (example) {
      const code = readFileSync(
        join(process.cwd(), "components/examples", `${example}.tsx`),
        "utf-8"
      );
      lines.unshift(setupFor(code, new Set(used.map(({ name }) => name.text))));
    } else {
      const keyword = statement.importClause?.isTypeOnly
        ? "import type"
        : "import";
      lines.unshift(
        `${keyword} { ${used.map((item) => item.getText(file)).join(", ")} } from "${path}";`
      );
    }
  }
  return lines.join("\n");
};

export const exampleSource = async (
  imports: string,
  content: string,
  single: boolean
) => {
  const jsx = single ? content : `<>${content}</>`;
  const names = new Set<string>();
  collectNames(parse(jsx), names);
  const setup = setupFor(imports, names).replaceAll(
    "eclipse/components/",
    "@/components/"
  );
  const result = await format(
    "example.tsx",
    `${setup}\n\nexport default function Example() { return (${jsx}); }`
  );
  if (result.errors.length) {
    throw new Error(`Invalid preview code: ${result.errors[0]?.message}`);
  }
  return result.code.trim();
};
