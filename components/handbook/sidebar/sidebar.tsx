"use client";

import { useRef } from "react";
import { useHandbookNav } from "@/components/handbook/context/handbook-nav-context";
import { useSidebarScroll } from "@/components/handbook/sidebar/use-sidebar-scroll";
import { useSidebarTree } from "@/components/handbook/sidebar/use-sidebar-tree";
import { SidebarNavRow } from "@/components/handbook/sidebar/sidebar-row";
import { sidebarSearchTrailLabels } from "@/lib/nav/sidebar-index";
import {
  stickyIndexForMeasure,
  useStickyRowTops,
} from "@/components/handbook/sidebar/use-sticky-row-tops";

export function Sidebar() {
  const {
    pathname,
    rootSection,
    sectionRootId,
    visibleRows,
    stickyPathIndex,
    stickyStackSize,
    expandedForTree,
    childIndex,
    onToggle,
    searching,
    noteSnippetsByRowId,
    searchHighlightQuery,
  } = useSidebarTree();
  const { nodes } = useHandbookNav();

  const asideRef = useRef<HTMLDivElement>(null);
  const activeRowRef = useRef<HTMLAnchorElement | null>(null);
  const { stickyTops, setStickyNode } = useStickyRowTops(
    stickyIndexForMeasure(searching, stickyPathIndex),
  );

  useSidebarScroll(
    { asideRef, activeRowRef },
    rootSection,
    pathname,
    visibleRows,
  );

  if (sectionRootId === null) {
    return <div className="min-h-0 flex-1" aria-hidden />;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div
        ref={asideRef}
        id="handbook-nav-aside"
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain px-3"
      >
        <div className="h-2 shrink-0" aria-hidden />
        <nav aria-label={searching ? "Search results" : "Handbook"}>
          <ul className="flex flex-col gap-0">
            {visibleRows.map((row) => {
              const active = pathname === row.href;
              const open = searching ? false : expandedForTree.has(row.id);
              const pathHighlight = searching
                ? active
                : active || expandedForTree.has(row.id);
              const stickyIndex = stickyPathIndex.get(row.id);
              const sticky = !searching && stickyIndex !== undefined;

              return (
                <li key={row.id} className="contents">
                  <SidebarNavRow
                    row={row}
                    pathname={pathname}
                    childIndex={childIndex}
                    open={open}
                    pathHighlight={pathHighlight}
                    active={active}
                    sticky={sticky}
                    stickyIndex={stickyIndex}
                    stickyTopPx={sticky ? stickyTops.get(row.id) : undefined}
                    stickyStackSize={stickyStackSize}
                    activeRowRef={activeRowRef}
                    setStickyNode={setStickyNode}
                    onToggle={onToggle}
                    flatSearch={searching}
                    noteSnippet={noteSnippetsByRowId.get(row.id)}
                    searchHighlightQuery={searchHighlightQuery}
                    searchTrail={
                      searching
                        ? sidebarSearchTrailLabels(nodes, row) || undefined
                        : undefined
                    }
                  />
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="h-4 shrink-0" aria-hidden />
      </div>
    </div>
  );
}