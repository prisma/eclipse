"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export const PageIndex = ({
  headings,
}: {
  headings: { url: string; title: ReactNode }[];
}) => {
  const [active, setActive] = useState(headings[0]?.url);
  useEffect(() => {
    const main = document.querySelector(".docs-main");
    if (!main) {
      return;
    }
    const targets = headings.map(({ url }) =>
      main.querySelector(`#${CSS.escape(url.slice(1))}`)
    );
    const update = () => {
      const threshold = main.getBoundingClientRect().top + 72;
      const index = targets.findLastIndex(
        (el) => el !== null && el.getBoundingClientRect().top <= threshold
      );
      const end =
        main.scrollTop > 0 &&
        main.scrollTop + main.clientHeight >= main.scrollHeight - 1;
      setActive(headings[end ? headings.length - 1 : Math.max(index, 0)]?.url);
    };
    update();
    main.addEventListener("scroll", update);
    return () => main.removeEventListener("scroll", update);
  }, [headings]);
  if (!headings.length) {
    return null;
  }
  return (
    <nav
      aria-label="On this page"
      className="docs-scroll hidden min-h-0 pt-12 pr-4 pb-2 text-sm xl:block"
    >
      <p className="mb-3 font-medium">On this page</p>
      {headings.map(({ title, url }) => (
        <a
          aria-current={active === url ? "location" : undefined}
          className="block border-border-weak border-l-2 py-1.5 pl-3 text-muted-foreground hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground"
          href={url}
          key={url}
        >
          {title}
        </a>
      ))}
    </nav>
  );
};
