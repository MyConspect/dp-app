import type { CatalogHubLayout } from "@/lib/catalog/types";

export type ClusterSnapshot = {
  id: string;
  title: string;
  /** Nested under another cluster in the same subject (matches `main` navParentSlug). */
  navParentSlug?: string;
  /** From mc-content `catalog/topic-bindings.json` when set. */
  markdownBasename?: string;
  /** When set, cluster hub uses sectioned layout (`sectionedHubHtml`). */
  hubLayout?: CatalogHubLayout;
};

export type SubjectSnapshot = {
  slug: string;
  title: string;
  track: string;
  clusters: ClusterSnapshot[];
  /** Topic file on the subject row (no extra cluster hop in nav). */
  markdownBasename?: string;
  /** When set, subject hub uses sectioned layout (`sectionedHubHtml`). */
  hubLayout?: CatalogHubLayout;
};
