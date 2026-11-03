import type { ComponentProps } from "react";

/**
 * The Prisma prism mark: cyan, yellow and red bands on a white tile. The
 * colors are brand-fixed and the same in both themes. Size it with
 * `className` like an icon; it is decorative unless you label it.
 */
export function PrismaMark(props: ComponentProps<"svg">) {
  return (
    <svg aria-hidden data-slot="prisma-mark" viewBox="0 0 263 264" {...props}>
      <rect fill="#ffffff" height="264" width="263" />
      <path
        fill="#04d5e7"
        d="M57.3357 92.5003L0 149.939V53.5L53.2105 0.10425V0H149.524L57.3357 92.5003Z"
      />
      <path
        fill="#fe4352"
        d="M263 91.7452L91.0537 264H0V172.229L171.92 0H263V91.7452Z"
      />
      <path
        fill="#febe29"
        d="M209.686 264H113.373L156.453 220.773L263.001 114.034V210.5L209.686 264Z"
      />
    </svg>
  );
}
