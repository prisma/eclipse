"use client";

import { Component, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";

export interface DocsSearchItem {
  description?: string;
  title: string;
  url: string;
}

const isCommandK = (event: KeyboardEvent) =>
  (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

/**
 * ⌘K quick search over the component pages, ported from the console's quick
 * search. Owns its trigger button and the global shortcut.
 */
export const DocsSearch = ({ items }: { items: DocsSearchItem[] }) => {
  const [opener, setOpener] = useState<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const listboxId = useId();
  const optionIdPrefix = useId();

  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = normalizedQuery
    ? items.filter((item) =>
        `${item.title} ${item.description ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : items;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isCommandK(event)) {
        return;
      }

      event.preventDefault();
      const active = document.activeElement;
      const source = active instanceof HTMLElement ? active : document.body;
      setOpener((current) => (current ? null : source));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!opener) {
      return;
    }

    setQuery("");
    setActiveIndex(0);
    inputRef.current?.focus();
    return () => opener.focus({ preventScroll: true });
  }, [opener]);

  useEffect(() => {
    itemRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const open = (item: DocsSearchItem) => {
    setOpener(null);
    router.push(item.url);
  };

  const handleSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    const count = filteredItems.length;

    if (event.key === "Escape") {
      event.preventDefault();
      setOpener(null);
      return;
    }

    if (count === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % count);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + count) % count);
      return;
    }

    const item = filteredItems[activeIndex];

    if (event.key === "Enter" && item) {
      event.preventDefault();
      open(item);
    }
  };

  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-label="Search docs"
        className="docs-search flex h-7.5 min-w-0 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full text-left text-muted-foreground text-sm hover:text-foreground max-docs:absolute max-docs:top-2.75 max-docs:right-4 max-docs:size-8.5 docs:mx-3 docs:mt-4 docs:mb-1 docs:border docs:border-border-weak docs:bg-card docs:px-2.5"
        onClick={(event) => setOpener(event.currentTarget)}
        type="button"
      >
        <Search aria-hidden className="size-3.5 shrink-0" />
        <span className="flex-1 truncate max-docs:hidden">Search docs</span>
        <kbd className="shrink-0 font-medium font-sans text-foreground/75 text-xs max-docs:hidden">
          ⌘ K
        </kbd>
      </button>
      {opener ? (
        <div className="fixed inset-0 z-40 bg-background/70">
          <button
            aria-label="Close search"
            className="absolute inset-0 size-full cursor-default"
            onClick={() => setOpener(null)}
            tabIndex={-1}
            type="button"
          />
          <div
            aria-label="Search docs"
            aria-modal="true"
            className="fixed top-[52px] left-1/2 grid max-h-[min(520px,calc(100dvh-72px))] w-[min(520px,calc(100vw-32px))] -translate-x-1/2 grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-lg"
            role="dialog"
          >
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-border border-b p-2">
              <Search aria-hidden className="size-4 text-muted-foreground" />
              <input
                aria-activedescendant={
                  filteredItems.length > 0
                    ? `${optionIdPrefix}-${activeIndex}`
                    : undefined
                }
                aria-controls={listboxId}
                aria-expanded
                aria-label="Search docs"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search docs..."
                ref={inputRef}
                role="combobox"
                value={query}
              />
              <span className="inline-flex h-6.5 min-w-8.5 items-center justify-center rounded-sm border border-border font-mono text-2xs text-muted-foreground">
                Esc
              </span>
            </div>
            <div className="overflow-y-auto p-2" id={listboxId} role="listbox">
              {filteredItems.map((item, index) => (
                <Link
                  aria-selected={index === activeIndex}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-md p-2 aria-selected:bg-accent"
                  href={item.url}
                  id={`${optionIdPrefix}-${index}`}
                  key={item.url}
                  onClick={(event) => {
                    event.preventDefault();
                    open(item);
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  ref={(element) => {
                    itemRefs.current[index] = element;
                  }}
                  role="option"
                >
                  <span className="inline-flex size-5.5 items-center justify-center text-muted-foreground">
                    <Component aria-hidden className="size-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-sm">
                      {item.title}
                    </span>
                    {item.description ? (
                      <span className="mt-px block truncate text-muted-foreground text-xs">
                        {item.description}
                      </span>
                    ) : null}
                  </span>
                </Link>
              ))}
              {filteredItems.length === 0 ? (
                <div className="px-2 py-4 text-muted-foreground text-sm">
                  No results
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
