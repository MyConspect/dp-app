"use client";

import Link from "next/link";
import { useCallback, type RefObject } from "react";
import { sidebarChildrenIndexed } from "@/lib/nav/sidebar-index";
import type { SidebarRow } from "@/lib/nav/types";
import { SidebarChevron } from "@/components/assets/icons/sidebar-chevron";
import {
  handleBranchRowClick,
  rowLabelClass,
  rowShellClass,
  sidebarRowStyle,
} from "@/components/handbook/sidebar/sidebar-row-model";
import { NoteSearchSnippetHighlighted } from "@/components/handbook/sidebar/note-search-snippet";

type SidebarNavRowProps = {
  row: SidebarRow;
  pathname: string;
  childIndex: Parameters<typeof sidebarChildrenIndexed>[0];
  open: boolean;
  pathHighlight: boolean;
  active: boolean;
  sticky: boolean;
  stickyIndex: number | undefined;
  stickyTopPx: number | undefined;
  stickyStackSize: number;
  activeRowRef: RefObject<HTMLAnchorElement | null>;
  setStickyNode: (id: string, node: HTMLAnchorElement | null) => void;
  onToggle: (id: string, parentId: string | null) => void;
  /** Flat result list: no chevrons, single indent, navigate on click. */
  flatSearch?: boolean;
  /** Notes search: excerpt below title. */
  noteSnippet?: string;
  searchHighlightQuery?: string;
  /** Browse path to this hit (Topics/Notes flat list). */
  searchTrail?: string;
};

export function SidebarNavRow({
  row,
  pathname,
  childIndex,
  open,
  pathHighlight,
  active,
  sticky,
  stickyIndex,
  stickyTopPx,
  stickyStackSize,
  activeRowRef,
  setStickyNode,
  onToggle,
  flatSearch = false,
  noteSnippet,
  searchHighlightQuery = "",
  searchTrail,
}: SidebarNavRowProps) {
  const hasChildren = sidebarChildrenIndexed(childIndex, row.id).length > 0;
  const branchRow = hasChildren && !flatSearch;
  const visualStep = flatSearch ? 0 : Math.max(0, row.step - 1);
  const style = sidebarRowStyle(visualStep, sticky, stickyIndex, stickyTopPx);
  const anchorRef = useCallback(
    (node: HTMLAnchorElement | null) => {
      if (active) activeRowRef.current = node;
      else if (node !== null && activeRowRef.current === node) {
        activeRowRef.current = null;
      }
      setStickyNode(row.id, sticky ? node : null);
    },
    [active, activeRowRef, row.id, setStickyNode, sticky],
  );
  const shellClass = rowShellClass(
    pathHighlight,
    sticky,
    stickyIndex ?? 0,
    stickyStackSize,
  );
  const labelClass = rowLabelClass(row.step);

  if (branchRow) {
    return (
      <Link
        ref={anchorRef}
        href={row.href}
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        onClick={(e) =>
          handleBranchRowClick(
            e,
            onToggle,
            row.id,
            row.parentId,
            row.href,
            pathname,
          )
        }
        className={[shellClass, "pr-2"].join(" ")}
        style={style}
      >
        <span className="mt-0.5 inline-flex w-4 shrink-0 justify-center pl-0.5">
          <SidebarChevron className="-translate-y-px" open={open} />
        </span>
        <span className={[labelClass, "break-words"].join(" ")}>
          {row.label}
        </span>
      </Link>
    );
  }

  const stackedSearchHit =
    flatSearch && (searchTrail !== undefined || noteSnippet !== undefined);

  return (
    <Link
      ref={anchorRef}
      href={row.href}
      aria-current={active ? "page" : undefined}
      className={[
        shellClass,
        stackedSearchHit ? "flex flex-col gap-0.5" : labelClass,
        "break-words pr-2",
      ].join(" ")}
      style={style}
    >
      {stackedSearchHit ? (
        <>
          <span className={labelClass}>{row.label}</span>
          {searchTrail ? (
            <span className="text-xs leading-snug text-zinc-500 line-clamp-2 dark:text-zinc-500">
              {searchTrail}
            </span>
          ) : null}
          {noteSnippet ? (
            <span className="text-sm leading-relaxed text-zinc-600 line-clamp-3 dark:text-zinc-400">
              <NoteSearchSnippetHighlighted
                text={noteSnippet}
                query={searchHighlightQuery}
              />
            </span>
          ) : null}
        </>
      ) : (
        row.label
      )}
    </Link>
  );
}