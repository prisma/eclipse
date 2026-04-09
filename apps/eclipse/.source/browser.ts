// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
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
}>();
const browserCollections = {
  designSystem: create.doc("designSystem", {"index.mdx": () => import("../content/design-system/index.mdx?collection=designSystem"), "components/button.mdx": () => import("../content/design-system/components/button.mdx?collection=designSystem"), "tokens/colors.mdx": () => import("../content/design-system/tokens/colors.mdx?collection=designSystem"), "tokens/spacing.mdx": () => import("../content/design-system/tokens/spacing.mdx?collection=designSystem"), "tokens/typography.mdx": () => import("../content/design-system/tokens/typography.mdx?collection=designSystem"), }),
};
export default browserCollections;