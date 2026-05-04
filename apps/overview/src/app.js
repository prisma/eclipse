const components = [
  {
    description: "User and workspace identity marks.",
    group: "Identity",
    name: "Avatar",
    preview: `<div class="avatar-stack"><span>SC</span><span>EV</span><span>PR</span></div>`,
    slug: "avatar",
  },
  {
    description: "Compact labels for state, type, or metadata.",
    group: "Status",
    name: "Badge",
    preview: `<div class="badge-row"><span class="badge badge-green">Stable</span><span class="badge">Beta</span></div>`,
    slug: "badge",
  },
  {
    description: "Persistent contextual messages.",
    group: "Feedback",
    name: "Banner",
    preview: `<div class="banner-preview"><strong>Production</strong><span>Connection healthy</span></div>`,
    slug: "banner",
  },
  {
    description: "Hierarchy trails for nested pages.",
    group: "Navigation",
    name: "Breadcrumbs",
    preview: `<div class="crumbs"><span>Docs</span><span>/</span><span>Components</span><span>/</span><strong>Button</strong></div>`,
    slug: "breadcrumbs",
  },
  {
    api: [
      [
        "asChild",
        "boolean",
        "false",
        "Render the button styles on a child element via Radix Slot.",
      ],
      [
        "variant",
        '"ppg" | "orm" | "default" | "default-strong" | "default-weak" | "error" | "success" | "link"',
        '"default"',
        "Visual treatment.",
      ],
      [
        "size",
        '"lg" | "xl" | "2xl" | "3xl" | "icon-lg" | "icon-xl" | "icon-2xl" | "icon-3xl"',
        '"lg"',
        "Button height, padding, and icon sizing.",
      ],
      ["children", "ReactNode", "-", "Button content."],
      [
        "className",
        "string",
        "-",
        "Additional class names merged into the component.",
      ],
      [
        "disabled",
        "boolean",
        "-",
        "Prevents interaction and applies disabled styling.",
      ],
      ["type", '"button" | "submit" | "reset"', "-", "Native button type."],
      [
        "onClick",
        "MouseEventHandler<HTMLButtonElement>",
        "-",
        "Click handler.",
      ],
    ],
    description:
      "Displays an action trigger with Eclipse variants, sizing, and disabled states.",
    group: "Actions",
    name: "Button",
    preview: `<div class="button-row"><button class="demo-button">Create</button><button class="demo-button ghost">Cancel</button></div>`,
    slug: "button",
    usage: `import { Button } from "@prisma/eclipse";

export function ButtonDemo() {
  return <Button variant="ppg">Create project</Button>;
}`,
    variations: [
      {
        code: `import { Button } from "@prisma/eclipse";

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="ppg">PPG</Button>
      <Button variant="orm">ORM</Button>
      <Button variant="default">Default</Button>
      <Button variant="error">Error</Button>
    </div>
  );
}`,
        preview: `<div class="button-row wrap"><button class="demo-button">PPG</button><button class="demo-button orm">ORM</button><button class="demo-button ghost">Default</button><button class="demo-button danger">Error</button></div>`,
        title: "Variants",
      },
      {
        code: `import { Button } from "@prisma/eclipse";

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="lg">Small</Button>
      <Button size="xl">Large</Button>
      <Button size="2xl">Extra Large</Button>
    </div>
  );
}`,
        preview: `<div class="button-row wrap"><button class="demo-button small">Small</button><button class="demo-button">Large</button><button class="demo-button wide">Extra Large</button></div>`,
        title: "Sizes",
      },
      {
        code: `import { Plus, ExternalLink } from "lucide-react";
import { Button } from "@prisma/eclipse";

export function IconButtons() {
  return (
    <div className="flex gap-2">
      <Button size="icon-xl" aria-label="Add item">
        <Plus />
      </Button>
      <Button variant="default" size="icon-xl" aria-label="Open">
        <ExternalLink />
      </Button>
    </div>
  );
}`,
        preview: `<div class="button-row"><button class="demo-button icon-only">+</button><button class="demo-button icon-only ghost">↗</button></div>`,
        title: "Icon Only",
      },
      {
        code: `import { Button } from "@prisma/eclipse";

export function DisabledButton() {
  return <Button disabled>Disabled</Button>;
}`,
        preview: `<div class="button-row"><button class="demo-button disabled">Disabled</button></div>`,
        title: "Disabled",
      },
    ],
  },
  {
    description: "Binary and multi-select form controls.",
    group: "Forms",
    name: "Checkbox",
    preview: `<label class="check-row"><span class="check-mark">✓</span><span>Enable pooling</span></label>`,
    slug: "checkbox",
  },
  {
    description: "Inline and block code treatments.",
    group: "Content",
    name: "Code",
    preview: `<pre class="code-preview"><code>import { Button } from "@prisma/eclipse";</code></pre>`,
    slug: "code",
  },
  {
    description: "Focused confirmation and task flows.",
    group: "Overlays",
    name: "Dialog",
    preview: `<div class="dialog-preview"><div></div><strong>Delete project?</strong><span>This action cannot be undone.</span></div>`,
    slug: "dialog",
  },
  {
    description: "Contextual menus for compact actions.",
    group: "Overlays",
    name: "Dropdown",
    preview: `<div class="dropdown-preview"><button>Options</button><div><span>Rename</span><span>Archive</span></div></div>`,
    slug: "dropdown",
  },
  {
    description: "Single-line text entry.",
    group: "Forms",
    name: "Input",
    preview: `<label class="input-preview"><span>Database URL</span><input value="postgresql://..." readonly /></label>`,
    slug: "input",
  },
  {
    description: "Field labels and supporting hints.",
    group: "Forms",
    name: "Label",
    preview: `<div class="label-preview"><span>Project name</span><strong>Required</strong></div>`,
    slug: "label",
  },
  {
    description: "Inline and standalone navigation links.",
    group: "Navigation",
    name: "Link",
    preview: `<div class="link-preview">View migration guide <span>→</span></div>`,
    slug: "link",
  },
  {
    description: "Grouped navigation and command surfaces.",
    group: "Navigation",
    name: "Menu",
    preview: `<div class="menu-preview"><span class="selected">Overview</span><span>Components</span><span>Tokens</span></div>`,
    slug: "menu",
  },
  {
    description: "Single-choice selection from known options.",
    group: "Forms",
    name: "Select",
    preview: `<div class="select-preview"><span>Region</span><strong>us-east-1</strong><span>⌄</span></div>`,
    slug: "select",
  },
  {
    description: "Immediate on/off settings.",
    group: "Forms",
    name: "Switch",
    preview: `<div class="switch-preview"><span></span><strong>Auto deploy</strong></div>`,
    slug: "switch",
  },
  {
    description: "Dense rows for comparing structured records.",
    group: "Data Display",
    name: "Table",
    preview: `<div class="table-preview"><span></span><span></span><span></span><span></span><span></span><span></span></div>`,
    slug: "table",
  },
  {
    description: "Peer views within one context.",
    group: "Navigation",
    name: "Tabs",
    preview: `<div class="tabs-preview"><span class="active">Preview</span><span>Code</span><span>Props</span></div>`,
    slug: "tabs",
  },
  {
    description: "Transient feedback for completed actions.",
    group: "Feedback",
    name: "Toast",
    preview: `<div class="toast-preview"><strong>Saved</strong><span>Schema updated.</span></div>`,
    slug: "toast",
  },
  {
    description: "Short labels for icon-only or ambiguous controls.",
    group: "Overlays",
    name: "Tooltip",
    preview: `<div class="tooltip-preview"><button>?</button><span>Help text</span></div>`,
    slug: "tooltip",
  },
];

const grid = document.querySelector("#component-grid");
const title = document.querySelector("#page-title");
const resultCount = document.querySelector("#result-count");
const searchInput = document.querySelector(".search input");
const componentLinks = [
  ...document.querySelectorAll('.nested-list[aria-label="Components"] a'),
];
const primaryLinks = [...document.querySelectorAll(".nav-list a")];

const groupApis = {
  Actions: [
    ["variant", "string", '"default"', "Visual emphasis for the action."],
    ["size", "string", '"md"', "Control height and spacing."],
    ["disabled", "boolean", "false", "Prevents interaction."],
    ["children", "ReactNode", "-", "Visible label or content."],
  ],
  Content: [
    ["children", "string | ReactNode", "-", "Code or text content."],
    ["language", "string", "-", "Syntax language."],
    ["copyable", "boolean", "false", "Shows copy affordance."],
    ["className", "string", "-", "Additional class names."],
  ],
  "Data Display": [
    [
      "data",
      "Array<Record<string, unknown>>",
      "[]",
      "Rows rendered by the component.",
    ],
    [
      "columns",
      "ColumnDefinition[]",
      "[]",
      "Column labels and cell renderers.",
    ],
    ["rowKey", "string | function", "-", "Stable key for each row."],
    ["emptyState", "ReactNode", "-", "Content shown when no rows exist."],
  ],
  Feedback: [
    [
      "variant",
      '"info" | "success" | "warning" | "error"',
      '"info"',
      "Semantic tone.",
    ],
    ["title", "string", "-", "Short heading."],
    ["children", "ReactNode", "-", "Supporting content."],
    ["dismissible", "boolean", "false", "Allows users to close the message."],
  ],
  Forms: [
    ["id", "string", "-", "Associates the control with a label."],
    ["name", "string", "-", "Native form field name."],
    ["value", "string", "-", "Current form value."],
    ["disabled", "boolean", "false", "Prevents interaction."],
    ["required", "boolean", "false", "Marks the field as required."],
  ],
  Identity: [
    ["src", "string", "-", "Image source."],
    ["alt", "string", "-", "Accessible image text."],
    ["fallback", "string", "-", "Text shown when no image is available."],
    ["size", '"sm" | "md" | "lg"', '"md"', "Avatar dimensions."],
  ],
  Navigation: [
    ["href", "string", "-", "Navigation target when rendered as a link."],
    ["active", "boolean", "false", "Marks the current item."],
    ["children", "ReactNode", "-", "Visible label or nested content."],
    ["className", "string", "-", "Additional class names."],
  ],
  Overlays: [
    ["open", "boolean", "-", "Controlled open state."],
    ["defaultOpen", "boolean", "false", "Initial uncontrolled open state."],
    [
      "onOpenChange",
      "(open: boolean) => void",
      "-",
      "Open state change callback.",
    ],
    ["children", "ReactNode", "-", "Trigger and overlay content."],
  ],
  Status: [
    [
      "variant",
      '"neutral" | "success" | "warning" | "error"',
      '"neutral"',
      "Semantic tone.",
    ],
    ["children", "ReactNode", "-", "Badge label."],
    ["icon", "ReactNode", "-", "Optional leading icon."],
    ["className", "string", "-", "Additional class names."],
  ],
};

const usageSnippets = {
  avatar: `import { Avatar } from "@prisma/eclipse";

export function AvatarDemo() {
  return <Avatar fallback="SC" alt="Soren Schmidt" />;
}`,
  badge: `import { Badge } from "@prisma/eclipse";

export function BadgeDemo() {
  return <Badge variant="success">Stable</Badge>;
}`,
  banner: `import { Banner } from "@prisma/eclipse";

export function BannerDemo() {
  return (
    <Banner variant="success" title="Production">
      Connection healthy
    </Banner>
  );
}`,
  breadcrumbs: `import { Breadcrumbs } from "@prisma/eclipse";

export function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={[
        { label: "Docs", href: "/" },
        { label: "Components", href: "/components" },
        { label: "Button" },
      ]}
    />
  );
}`,
  checkbox: `import { Checkbox } from "@prisma/eclipse";

export function CheckboxDemo() {
  return <Checkbox id="pooling" label="Enable pooling" defaultChecked />;
}`,
  code: `import { Code } from "@prisma/eclipse";

export function CodeDemo() {
  return <Code language="tsx">{'import { Button } from "@prisma/eclipse";'}</Code>;
}`,
  dialog: `import { Button, Dialog } from "@prisma/eclipse";

export function DialogDemo() {
  return (
    <Dialog>
      <Dialog.Trigger asChild>
        <Button>Delete project</Button>
      </Dialog.Trigger>
      <Dialog.Content title="Delete project?">
        This action cannot be undone.
      </Dialog.Content>
    </Dialog>
  );
}`,
  dropdown: `import { Button, Dropdown } from "@prisma/eclipse";

export function DropdownDemo() {
  return (
    <Dropdown>
      <Dropdown.Trigger asChild>
        <Button variant="default">Options</Button>
      </Dropdown.Trigger>
      <Dropdown.Item>Rename</Dropdown.Item>
      <Dropdown.Item>Archive</Dropdown.Item>
    </Dropdown>
  );
}`,
  input: `import { Input } from "@prisma/eclipse";

export function InputDemo() {
  return <Input id="database-url" label="Database URL" placeholder="postgresql://..." />;
}`,
  label: `import { Input, Label } from "@prisma/eclipse";

export function LabelDemo() {
  return (
    <div>
      <Label htmlFor="project-name">Project name</Label>
      <Input id="project-name" />
    </div>
  );
}`,
  link: `import { Link } from "@prisma/eclipse";

export function LinkDemo() {
  return <Link href="/components/button">View button docs</Link>;
}`,
  menu: `import { Menu } from "@prisma/eclipse";

export function MenuDemo() {
  return <Menu items={["Overview", "Components", "Tokens"]} active="Overview" />;
}`,
  select: `import { Select } from "@prisma/eclipse";

export function SelectDemo() {
  return (
    <Select
      label="Region"
      value="us-east-1"
      options={["us-east-1", "eu-west-1"]}
    />
  );
}`,
  switch: `import { Switch } from "@prisma/eclipse";

export function SwitchDemo() {
  return <Switch label="Auto deploy" defaultChecked />;
}`,
  table: `import { Table } from "@prisma/eclipse";

export function TableDemo() {
  return (
    <Table
      columns={[{ key: "name", label: "Name" }, { key: "status", label: "Status" }]}
      data={[{ name: "Production", status: "Healthy" }]}
    />
  );
}`,
  tabs: `import { Tabs } from "@prisma/eclipse";

export function TabsDemo() {
  return (
    <Tabs
      defaultValue="preview"
      items={[
        { value: "preview", label: "Preview" },
        { value: "code", label: "Code" },
      ]}
    />
  );
}`,
  toast: `import { Toast } from "@prisma/eclipse";

export function ToastDemo() {
  return <Toast title="Saved">Schema updated.</Toast>;
}`,
  tooltip: `import { Tooltip } from "@prisma/eclipse";

export function TooltipDemo() {
  return (
    <Tooltip content="Help text">
      <button type="button">?</button>
    </Tooltip>
  );
}`,
};

const routeFilter = () => {
  const match = window.location.pathname.match(/^\/components\/([^/]+)\/?$/);
  return match?.[1] ?? null;
};

const normalize = (value) => value.trim().toLowerCase();

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const componentTag = (component) => component.name.replaceAll(" ", "");

const defaultUsage = (component) => usageSnippets[component.slug];

const defaultVariations = (component) => {
  const tag = componentTag(component);
  return [
    {
      code: defaultUsage(component),
      preview: component.preview,
      title: "Default",
    },
    {
      code: `${usageSnippets[component.slug]}

export function ${tag}Variation() {
  return <${tag} className="w-full" />;
}`,
      preview: component.preview,
      title: `${component.group} Variation`,
    },
  ];
};

const apiRows = (component) =>
  component.api ?? groupApis[component.group] ?? groupApis.Navigation;

const cardFor = (component) => `
    <article class="component-card">
      <a class="card-link" href="/components/${component.slug}" aria-label="${component.name} component">
        <div class="preview-surface">${component.preview}</div>
        <div class="card-body">
          <div>
            <h2>${component.name}</h2>
            <p>${component.description}</p>
          </div>
          <span>${component.group}</span>
        </div>
      </a>
    </article>
  `;

const codeBlock = (code) =>
  `<pre class="snippet"><code>${escapeHtml(code)}</code></pre>`;

const installMarkup = (component) => {
  const tag = componentTag(component);
  return `
    <section class="detail-section" id="installation">
      <h2>Installation</h2>
      <div class="snippet-grid">
        <div>
          <h3>Package</h3>
          ${codeBlock("pnpm add @prisma/eclipse")}
        </div>
        <div>
          <h3>Barrel</h3>
          ${codeBlock(`import { ${tag} } from "@prisma/eclipse";`)}
        </div>
        <div>
          <h3>Granular</h3>
          ${codeBlock(`import { ${tag} } from "@prisma/eclipse/components/${component.slug}";`)}
        </div>
      </div>
    </section>
  `;
};

const examplesMarkup = (component) => {
  const variations = component.variations ?? defaultVariations(component);
  return `
    <section class="detail-section" id="examples">
      <h2>Examples</h2>
      <div class="example-list">
        ${variations
          .map(
            (variation) => `
              <article class="example-block">
                <h3>${variation.title}</h3>
                <div class="example-preview">${variation.preview}</div>
                ${codeBlock(variation.code)}
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
};

const apiMarkup = (component) => `
    <section class="detail-section" id="api-reference">
      <h2>API Reference</h2>
      <div class="api-table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            ${apiRows(component)
              .map(
                ([prop, type, defaultValue, description]) => `
                  <tr>
                    <td><code>${escapeHtml(prop)}</code></td>
                    <td><code>${escapeHtml(type)}</code></td>
                    <td><code>${escapeHtml(defaultValue)}</code></td>
                    <td>${description}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;

const detailFor = (component) => {
  const usage = component.usage ?? defaultUsage(component);
  return `
    <article class="detail-page">
      <section class="detail-hero">
        <div>
          <p class="eyebrow">${component.group}</p>
          <h1>${component.name}</h1>
          <p>${component.description}</p>
        </div>
        <div class="detail-toc" aria-label="On this page">
          <span>On this page</span>
          <a href="#installation">Installation</a>
          <a href="#usage">Usage</a>
          <a href="#examples">Examples</a>
          <a href="#api-reference">API Reference</a>
        </div>
      </section>

      <section class="hero-example">
        <div class="example-preview large">${component.preview}</div>
        ${codeBlock(usage)}
      </section>

      ${installMarkup(component)}

      <section class="detail-section" id="usage">
        <h2>Usage</h2>
        ${codeBlock(usage)}
      </section>

      ${examplesMarkup(component)}
      ${apiMarkup(component)}
    </article>
  `;
};

const renderOverview = (query) => {
  const filtered = components.filter((component) => {
    const searchable =
      `${component.name} ${component.group} ${component.description}`.toLowerCase();
    return searchable.includes(query);
  });

  title.textContent = "Components";
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "component" : "components"}`;
  grid.className = "component-grid";
  grid.innerHTML = filtered.map(cardFor).join("");
  document.title = "Eclipse";
};

const renderDetail = (component) => {
  document.body.classList.add("is-detail");
  title.textContent = component.name;
  resultCount.textContent = "";
  grid.className = "detail-container";
  grid.innerHTML = detailFor(component);
  document.title = `${component.name} - Eclipse`;
};

const render = () => {
  const slug = routeFilter();
  const query = normalize(searchInput.value);
  const routeComponent = components.find(
    (component) => component.slug === slug
  );

  if (routeComponent) {
    renderDetail(routeComponent);
  } else {
    document.body.classList.remove("is-detail");
    renderOverview(query);
  }

  for (const link of primaryLinks) {
    link.classList.toggle(
      "active",
      link.pathname === window.location.pathname ||
        (!slug && link.pathname === "/")
    );
  }

  for (const link of componentLinks) {
    link.classList.toggle("active", link.pathname === window.location.pathname);
  }
};

searchInput.addEventListener("input", render);

window.addEventListener("popstate", render);

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");

  if (!link || link.origin !== window.location.origin) {
    return;
  }

  event.preventDefault();
  window.history.pushState({}, "", link.href);
  render();
});

render();
