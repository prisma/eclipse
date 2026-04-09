// source.config.ts
import remarkDirective from "remark-directive";
import {
  remarkDirectiveAdmonition,
  remarkMdxFiles
} from "fumadocs-core/mdx-plugins";
import { remarkImage } from "fumadocs-core/mdx-plugins";
import {
  defineConfig,
  defineDocs,
  frontmatterSchema,
  metaSchema
} from "fumadocs-mdx/config";
import lastModified from "fumadocs-mdx/plugins/last-modified";
import convert from "npm-to-yarn";
var designSystem = defineDocs({
  dir: "content/design-system",
  docs: {
    schema: frontmatterSchema,
    postprocess: {
      includeProcessedMarkdown: true
    }
  },
  meta: {
    schema: metaSchema
  }
});
var source_config_default = defineConfig({
  plugins: [lastModified()],
  mdxOptions: {
    remarkPlugins: [
      remarkDirective,
      remarkDirectiveAdmonition,
      remarkImage,
      remarkMdxFiles
    ],
    remarkCodeTabOptions: {
      parseMdx: true
    },
    remarkNpmOptions: {
      persist: {
        id: "package-manager"
      },
      // Custom package managers to add --bun flag for bunx commands
      packageManagers: [
        { command: (cmd) => convert(cmd.replace(/^npm init -y$/, "npm init"), "npm"), name: "npm" },
        { command: (cmd) => convert(cmd.replace(/^npm init -y$/, "npm init"), "pnpm"), name: "pnpm" },
        { command: (cmd) => convert(cmd.replace(/^npm init -y$/, "npm init"), "yarn"), name: "yarn" },
        {
          command: (cmd) => {
            const converted = convert(cmd.replace(/^npm init -y$/, "npm init"), "bun");
            if (!converted) return void 0;
            return converted.replace(/^bun x /, "bunx --bun ");
          },
          name: "bun"
        }
      ]
    }
  }
});
export {
  source_config_default as default,
  designSystem
};
