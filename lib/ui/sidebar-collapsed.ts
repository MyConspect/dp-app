export const SIDEBAR_COLLAPSED_STORAGE_KEY = "devprimer.sidebarCollapsed";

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
