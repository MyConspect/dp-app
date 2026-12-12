import { migrateLocalStorageItem } from "@/lib/ui/migrate-local-storage-item";

export const SIDEBAR_COLLAPSED_STORAGE_KEY = "devprimer.sidebarCollapsed";
const SIDEBAR_COLLAPSED_STORAGE_KEY_LEGACY = "myconspect.sidebarCollapsed";

export function readSidebarCollapsed(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const stored =
      migrateLocalStorageItem(
        SIDEBAR_COLLAPSED_STORAGE_KEY_LEGACY,
        SIDEBAR_COLLAPSED_STORAGE_KEY,
      ) ?? window.localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY);
    return stored === "1";
  } catch {
    return false;
  }
}

export function writeSidebarCollapsed(collapsed: boolean): void {
  try {
    window.localStorage.setItem(
      SIDEBAR_COLLAPSED_STORAGE_KEY,
      collapsed ? "1" : "0",
    );
  } catch {
    /* storage blocked */
  }
}
