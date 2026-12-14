"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useHandbookNav } from "@/components/handbook/context/handbook-nav-context";
import { HandbookSidebarAside } from "@/components/handbook/shell/handbook-sidebar-aside";
import { useHandbookMobileNavViewport } from "@/components/handbook/shell/use-handbook-mobile-nav-viewport";
import { useHandbookMobileSidebar } from "@/components/handbook/shell/handbook-mobile-sidebar-context";
import { findRowByHref, sidebarChildrenIndexed } from "@/lib/nav/sidebar-index";

function CloseSidebarOnLeafNavigate() {
  const pathname = usePathname();
  const { closeSidebar } = useHandbookMobileSidebar();
  const { nodes, childIndex } = useHandbookNav();

  useEffect(() => {
    const row = findRowByHref(nodes, pathname);
    if (!row) return;
    if (sidebarChildrenIndexed(childIndex, row.id).length > 0) return;
    closeSidebar();
  }, [pathname, closeSidebar, nodes, childIndex]);

  return null;
}

export function HandbookMobileSidebarDrawer() {
  const isMobileViewport = useHandbookMobileNavViewport();
  const { open, closeSidebar } = useHandbookMobileSidebar();
  const [navTreeMounted, setNavTreeMounted] = useState(false);
  if (open && !navTreeMounted) {
    setNavTreeMounted(true);
  }

  useEffect(() => {
    if (!isMobileViewport || !open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSidebar();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileViewport, open, closeSidebar]);

  if (!isMobileViewport) {
    return null;
  }

  const showNavTree = navTreeMounted;

  return (
    <>
      <CloseSidebarOnLeafNavigate />
      {showNavTree ? (
        <div
          className={[
            "fixed inset-x-0 bottom-0 top-[var(--handbook-header-height)] z-40 bg-surface md:hidden",
            open ? "" : "hidden",
          ].join(" ")}
          role="dialog"
          aria-modal={open}
          aria-hidden={!open}
          inert={!open ? true : undefined}
          aria-label="Navigation"
        >
          <HandbookSidebarAside
            id="handbook-mobile-sidebar"
            layout="mobile"
            className="h-full border-0"
          />
        </div>
      ) : null}
    </>
  );
}