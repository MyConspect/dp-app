import type { ContentLocale } from "@/lib/i18n/locales";
import type { HandbookSection } from "@/lib/nav/types";

export type CatalogStep = 0 | 1 | 2 | 3;

/** Hub main column: flat child list vs titled sections with nested links. */
export type CatalogHubLayout = "flat" | "sectioned";

export type CatalogNode = {
  id: string;
  parentId: string | null;
  step: CatalogStep;
  segment: string;
  section: HandbookSection;
  label: Partial<Record<ContentLocale, string>> & { en: string };
  /** `1_html_core` → `{root}/{locale}/1_html_core.md` */
  markdownBasename?: string;
  /** When set, hub pages use sectioned layout (see `sectionedHubHtml`). */
  hubLayout?: CatalogHubLayout;
};