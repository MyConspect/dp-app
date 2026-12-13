"use client";

import { useCallback, useEffect, useRef } from "react";
import { HandbookBreadcrumbs } from "@/components/handbook/breadcrumbs/handbook-breadcrumbs";
import { HandbookSidebarAside } from "@/components/handbook/shell/handbook-sidebar-aside";
import { useHandbookSidebarCollapse } from "@/components/handbook/shell/handbook-sidebar-collapse-context";
import {
  SidebarCollapseHandle,
  sidebarCollapseHandleAnchorClass,
} from "@/components/handbook/sidebar/sidebar-collapse-handle";

const shellTransition =
  "transition-[width,box-shadow] duration-200 ease-out motion-reduce:transition-none";

const HOVER_CLOSE_DELAY_MS = 120;

export function HandbookShellMain({ children }: { children: React.ReactNode }) {
  const { pinnedCollapsed, hoverOpen, setHoverOpen } =
    useHandbookSidebarCollapse();

  const sidebarHoverRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelHoverClose = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const scheduleHoverClose = useCallback(() => {
    cancelHoverClose();
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoverOpen(false);
      hoverCloseTimerRef.current = null;
    }, HOVER_CLOSE_DELAY_MS);
  }, [cancelHoverClose, setHoverOpen]);

  useEffect(() => () => cancelHoverClose(), [cancelHoverClose]);

  const isCollapseHandleTarget = useCallback((node: EventTarget | null) => {
    return (
      node instanceof Element &&
      node.closest("[data-sidebar-collapse-handle]") !== null
    );
  }, []);

  const openHoverSidebar = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (isCollapseHandleTarget(event.target)) {
        return;
      }
      cancelHoverClose();
      if (pinnedCollapsed) {
        setHoverOpen(true);
      }
    },
    [cancelHoverClose, isCollapseHandleTarget, pinnedCollapsed, setHoverOpen],
  );

  const handleHoverZoneLeave = useCallback(
    (event: React.MouseEvent) => {
      if (!pinnedCollapsed) {
        return;
      }
      const related = event.relatedTarget;
      if (related instanceof Node) {
        if (sidebarHoverRef.current?.contains(related)) {
          return;
        }
      } else {
        const { clientX, clientY } = event;
        const under = document.elementFromPoint(clientX, clientY);
        if (under instanceof Node && sidebarHoverRef.current?.contains(under)) {
          return;
        }
      }
      scheduleHoverClose();
    },
    [pinnedCollapsed, scheduleHoverClose],
  );

  const sidebarVisuallyOpen = !pinnedCollapsed || hoverOpen;
  const sidebarWidth = sidebarVisuallyOpen
    ? "var(--handbook-sidebar-width)"
    : "var(--handbook-sidebar-collapsed-rail)";

  return (
    <div className="relative flex min-h-0 flex-1 items-stretch overflow-visible">
      <div
        ref={sidebarHoverRef}
        style={{ width: sidebarWidth }}
        className={[
          "relative z-50 hidden h-full min-h-0 shrink-0 self-stretch border-r border-border md:flex md:flex-col",
          shellTransition,
          "overflow-visible",
          pinnedCollapsed && !hoverOpen
            ? "handbook-sidebar-collapsed-rail bg-background"
            : "bg-surface",
        ].join(" ")}
        onMouseEnter={openHoverSidebar}
        onMouseLeave={handleHoverZoneLeave}
      >
        <div className="relative min-h-0 w-full flex-1 overflow-hidden">
          {sidebarVisuallyOpen ? (
            <HandbookSidebarAside
              id="handbook-desktop-sidebar"
              collapsed={false}
              className="flex h-full w-[var(--handbook-sidebar-width)] border-r-0"
            />
          ) : (
            <HandbookSidebarAside
              id="handbook-desktop-sidebar"
              collapsed
              className="pointer-events-none flex h-full w-[var(--handbook-sidebar-width)] border-r-0 opacity-0"
            />
          )}
          {pinnedCollapsed && !hoverOpen ? (
            <div
              className="handbook-sidebar-collapsed-rail pointer-events-none absolute inset-0 z-40 bg-background"
              aria-hidden
            />
          ) : null}
        </div>

        <div
          data-sidebar-collapse-handle
          className={[sidebarCollapseHandleAnchorClass, "left-0 w-full"].join(
            " ",
          )}
          onMouseEnter={(event) => {
            event.stopPropagation();
            cancelHoverClose();
          }}
        >
          <SidebarCollapseHandle />
        </div>
      </div>

      <main className="relative z-0 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <div
          className={[
            "pointer-events-none relative z-0 flex h-[var(--handbook-breadcrumb-bar-height)] min-w-0 shrink-0 items-center border-b border-border py-1",
            "px-3 md:px-[18px]",
          ].join(" ")}
        >
          <div className="pointer-events-auto min-w-0">
            <HandbookBreadcrumbs />
          </div>
        </div>
        <div className="handbook-main-scroll min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-3 md:p-[18px]">
          {children}
        </div>
      </main>
    </div>
  );
}