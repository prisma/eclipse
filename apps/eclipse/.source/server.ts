// @ts-nocheck
import * as __fd_glob_7 from "../content/design-system/tokens/typography.mdx?collection=designSystem"
import * as __fd_glob_6 from "../content/design-system/tokens/spacing.mdx?collection=designSystem"
import * as __fd_glob_5 from "../content/design-system/tokens/colors.mdx?collection=designSystem"
import * as __fd_glob_4 from "../content/design-system/components/button.mdx?collection=designSystem"
import * as __fd_glob_3 from "../content/design-system/index.mdx?collection=designSystem"
import { default as __fd_glob_2 } from "../content/design-system/tokens/meta.json?collection=designSystem"
import { default as __fd_glob_1 } from "../content/design-system/components/meta.json?collection=designSystem"
import { default as __fd_glob_0 } from "../content/design-system/meta.json?collection=designSystem"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
} & {
  DocData: {
    designSystem: {
      /**
       * Last modified date of document file, obtained from version control.
       *
       */
      lastModified?: Date;
    },
  }
}>({"doc":{"passthroughs":["extractedReferences","lastModified"]}});

export const designSystem = await create.docs("designSystem", "content/design-system", {"meta.json": __fd_glob_0, "components/meta.json": __fd_glob_1, "tokens/meta.json": __fd_glob_2, }, {"index.mdx": __fd_glob_3, "components/button.mdx": __fd_glob_4, "tokens/colors.mdx": __fd_glob_5, "tokens/spacing.mdx": __fd_glob_6, "tokens/typography.mdx": __fd_glob_7, });