/**
 * One row in the flat nav list (build output or fixture).
 * Built **per locale**: `label` is already localized; ids/hrefs match across locales.
 * Tree: `parentId` → `id`. Use `buildChildrenIndex` for O(1) child lookups at scale.
 */

/** Sidebar depth: 0 = root, 5 = deepest leaf row. Indent/chevron from `step` only. */
export type SidebarStep = 0 | 1 | 2 | 3 | 4 | 5;

export type HandbookSection = "conspect" | "interviews";

/** Hub main column layout for this row’s page (from catalog). */
export type HubLayout = "flat" | "sectioned";

export interface SidebarRow {
  /** Stable internal id (e.g. `concept:dry`) — same across locale builds. */
  id: string;
  step: SidebarStep;
  /** Display title for this locale’s nav build. */
  label: string;
  parentId: string | null;
  /** Conspect vs Interviews — required on every row (filter/search at scale). */
  section: HandbookSection;
  /** Page URL — every sidebar row is clickable and has its own route. */
  href: string;
  /** When `"sectioned"`, hub shows H1 + per-child section headings and nested lists. */
  hubLayout?: HubLayout;
}

/** @deprecated Use `SidebarRow` — kept for fixtures import name. */
export type SidebarTestNode = SidebarRow;
