"use client";

import { SidebarCollapseToggle } from "@/components/handbook/sidebar/sidebar-collapse-toggle";

export const sidebarCollapseHandleAnchorClass =
  "pointer-events-none absolute top-1/2 z-[80] hidden h-0 -translate-y-1/2 md:block";

/** Button sits on the seam at the right edge of the seam tracker (see HandbookShellMain). */
export function SidebarCollapseHandle() {
  return (
    <div
      className="pointer-events-auto absolute top-0 left-full z-[80] -translate-x-1/2"
      data-sidebar-collapse-handle
    >
      <SidebarCollapseToggle />
    </div>
  );
}
