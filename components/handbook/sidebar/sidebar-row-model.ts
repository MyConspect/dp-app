import type { MouseEvent } from "react";
import type { SidebarRow } from "@/lib/nav/types";

/** Fallback sticky step before a row's height is measured. */
export const SIDEBAR_STICKY_ROW_PX = 40;

/** Cumulative sticky `top` (px). Unmeasured or empty rows use `fallbackPx`. */
export function stickyTopsFromHeights(
  orderedIds: readonly string[],
  heights: ReadonlyMap<string, number>,
  fallbackPx: number,
): Map<string, number> {
  const tops = new Map<string, number>();
  let offset = 0;
  for (const id of orderedIds) {
    tops.set(id, offset);
    const height = heights.get(id);
    offset += height !== undefined && height > 0 ? height : fallbackPx;
  }
  return tops;
}

const SIDEBAR_ROW_IDLE =
  "bg-surface hover:bg-zinc-100 dark:hover:bg-zinc-800/90";
const SIDEBAR_ROW_PATH = "bg-sidebar-path";
const SIDEBAR_ROW_SHELL =
  "flex min-h-[40px] min-w-0 items-start gap-0.5 py-2 transition-colors";

function stickyRowRadiusClass(stickyIndex: number, stackSize: number): string {
  if (stackSize <= 1) return "rounded-md";
  if (stickyIndex === 0) return "rounded-t-md rounded-b-none";
  if (stickyIndex === stackSize - 1) return "rounded-b-md rounded-t-none";
  return "rounded-none";
}

export function rowShellClass(
  pathHighlight: boolean,
  sticky: boolean,
  stickyIndex: number,
  stickyStackSize: number,
): string {
  const radius = sticky
    ? stickyRowRadiusClass(stickyIndex, stickyStackSize)
    : "rounded-md";
  const shell = [SIDEBAR_ROW_SHELL, radius, sticky ? "sticky z-20" : ""];

  if (!pathHighlight) {
    return [...shell, SIDEBAR_ROW_IDLE].join(" ");
  }

  return [...shell, SIDEBAR_ROW_PATH].join(" ");
}

export function rowLabelClass(step: SidebarRow["step"]): string {
  return [
    "min-w-0 flex-1 text-base leading-snug text-foreground",
    step === 0 ? "font-semibold" : "font-normal",
  ].join(" ");
}

export function sidebarRowStyle(
  visualStep: number,
  sticky: boolean,
  stickyIndex: number | undefined,
  stickyTopPx?: number,
): {
  paddingLeft: string;
  top?: string;
  zIndex?: number;
} {
  const top =
    stickyTopPx !== undefined
      ? `${stickyTopPx}px`
      : `calc(${stickyIndex} * var(--handbook-sidebar-sticky-row-px, ${SIDEBAR_STICKY_ROW_PX}px))`;

  return {
    paddingLeft: `calc(var(--handbook-sidebar-indent-base, 8px) + var(--handbook-sidebar-indent-step, 12px) * ${visualStep})`,
    ...(sticky && stickyIndex !== undefined
      ? {
          top,
          zIndex: 30 - stickyIndex,
        }
      : {}),
  };
}

export function handleBranchRowClick(
  e: MouseEvent<HTMLAnchorElement>,
  onToggle: (id: string, parentId: string | null) => void,
  id: string,
  parentId: string | null,
  href: string,
  pathname: string,
): void {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  if (pathname !== href) return;

  e.preventDefault();
  onToggle(id, parentId);
}