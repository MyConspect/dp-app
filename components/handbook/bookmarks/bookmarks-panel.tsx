"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { SidebarChevron } from "@/components/assets/icons/sidebar-chevron";
import {
  rowLabelClass,
  rowShellClass,
  sidebarRowStyle,
} from "@/components/handbook/sidebar/sidebar-row-model";
import {
  clearAllBookmarks,
  getServerBookmarks,
  readBookmarks,
  subscribeBookmarks,
} from "@/lib/nav/bookmarks";

const BOOKMARK_CHILD_STEP = 2;

const bookmarkLabelClass =
  "min-w-0 flex-1 text-base leading-snug font-normal text-foreground";

function toolbarHeaderShellClass(pathHighlight: boolean): string {
  const base =
    "flex min-w-0 items-center gap-0.5 rounded-md transition-colors";
  return pathHighlight
    ? `${base} bg-sidebar-path`
    : `${base} bg-surface hover:bg-zinc-100 dark:hover:bg-zinc-800/90`;
}

function IconTrash() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

export function BookmarksPanel({ toolbar = false }: { toolbar?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  const allBookmarks = useSyncExternalStore(
    subscribeBookmarks,
    readBookmarks,
    getServerBookmarks,
  );

  const hasActive = allBookmarks.some((bookmark) => bookmark.href === pathname);
  const pathHighlight = hasActive || open;

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (!hasActive && open) {
      setOpen(false);
    }
  }

  if (allBookmarks.length === 0) {
    return null;
  }

  const onClearAll = () => {
    if (window.confirm("Remove all bookmarks?")) {
      clearAllBookmarks();
      setOpen(false);
    }
  };

  const headerShell = toolbar
    ? toolbarHeaderShellClass(pathHighlight)
    : rowShellClass(pathHighlight, false, 0, 1);
  const headerStyle = toolbar ? undefined : sidebarRowStyle(0, false, undefined);
  const childVisualStep = Math.max(0, BOOKMARK_CHILD_STEP - 1);
  const childLabelClass = rowLabelClass(BOOKMARK_CHILD_STEP);

  return (
    <section
      aria-label="Bookmarks"
      className={[
        "handbook-bookmarks-root min-w-0",
        toolbar ? "handbook-bookmarks-root--toolbar" : "",
      ].join(" ")}
    >
      <div
        className={[
          headerShell,
          "handbook-bookmarks-header group w-full min-h-[var(--handbook-sidebar-section-switcher-height)] justify-between pr-2",
        ].join(" ")}
        style={headerStyle}
      >
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="handbook-bookmarks-header-toggle flex min-w-0 flex-1 items-start gap-0.5 text-left"
        >
          <span className="handbook-bookmarks-chevron mt-0.5 inline-flex w-4 shrink-0 items-center justify-center pl-0.5">
            <SidebarChevron className="-translate-y-px" open={open} />
          </span>
          <span className={[bookmarkLabelClass, "break-words"].join(" ")}>
            Bookmarks
          </span>
        </button>
        <div className="handbook-bookmarks-count relative mt-0.5 size-6 shrink-0">
          <span
            aria-hidden
            className="absolute inset-0 flex items-center justify-center text-sm font-normal tabular-nums text-muted-foreground transition-opacity group-hover:opacity-0"
          >
            {allBookmarks.length}
          </span>
          <button
            type="button"
            className="pointer-events-none absolute inset-0 inline-flex items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 hover:bg-zinc-100 hover:text-foreground focus-visible:pointer-events-auto focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/60 dark:hover:bg-zinc-800"
            aria-label="Clear all bookmarks"
            onClick={onClearAll}
          >
            <IconTrash />
          </button>
        </div>
      </div>
      {open ? (
        <ul className="handbook-bookmarks-list flex flex-col gap-0">
          {allBookmarks.map((bookmark) => {
            const active = bookmark.href === pathname;
            return (
              <li key={bookmark.href}>
                <Link
                  href={bookmark.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    rowShellClass(active, false, 0, 1),
                    childLabelClass,
                    "line-clamp-2 break-words pr-2",
                  ].join(" ")}
                  style={sidebarRowStyle(childVisualStep, false, undefined)}
                >
                  {bookmark.title}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}