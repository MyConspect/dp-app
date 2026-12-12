import { catalogLabel } from "@/lib/catalog";
import type { CatalogNode } from "@/lib/catalog/types";
import {
  materializeSidebarRows,
  type SidebarRowDraft,
} from "@/lib/nav/build-sidebar-rows";
import { flattenSingletonNavDrafts } from "@/lib/nav/flatten-singleton-nav";
import {
  buildChildrenIndex,
  countDescendantConcepts,
  sidebarChildrenIndexed,
} from "@/lib/nav/sidebar-index";
import { isConceptRowId, isTrackSidebarRowId } from "@/lib/nav/row-id";
import { slugify } from "@/lib/nav/slug";
import type { NoteSearchEntry } from "@/lib/nav/search-sidebar";
import type { ContentLocale } from "@/lib/i18n/locales";
import type { HubLayout, SidebarRow } from "@/lib/nav/types";
import type { ParsedTopic } from "@/lib/parse/parse";

export type HandbookPage = {
  href: string;
  title: string;
  html: string;
};

export type CatalogNavBuild = {
  rows: SidebarRow[];
  pages: HandbookPage[];
  pageByHref: Map<string, HandbookPage>;
  getNoteSearch: () => readonly NoteSearchEntry[];
};

/** Study `##` titles like `1. Foundations` — drop ordinal prefix in nav labels only. */
function sidebarGroupLabel(group: string): string {
  return group.replace(/^\d+\.\s*/, "");
}

/** Skip redundant `grp:` when `##` title repeats the catalog topic label (Event Loop → Event loop). */
function navLabelsMatch(a: string, b: string): boolean {
  const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();
  return norm(a) === norm(b);
}

/** Hub topic files — catalog children only; no parse concept rows. */
function noteBodyBlob(searchText?: string): string {
  return (searchText ?? "").toLowerCase().replace(/\s+/g, " ").trim();
}

function noteSearchBlob(title: string, searchText?: string): string {
  const titleBlob = title.toLowerCase().replace(/\s+/g, " ").trim();
  const bodyBlob = noteBodyBlob(searchText);
  return bodyBlob.length === 0 ? titleBlob : `${titleBlob} ${bodyBlob}`.trim();
}

function isCatalogHubMarkdown(
  markdownBasename: string | undefined,
  catalogSegment?: string,
): boolean {
  if (markdownBasename === undefined) {
    return false;
  }
  if (markdownBasename.endsWith("_hub")) {
    return true;
  }
  if (catalogSegment === "reference" && markdownBasename === "5_ts") {
    return true;
  }
  return (
    markdownBasename === "4_angular" ||
    markdownBasename === "4_vue" ||
    markdownBasename === "4_nuxt"
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function childListItemHtml(
  child: SidebarRow,
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  const qty = countDescendantConcepts(childIndex, child.id);
  const showQty = !isConceptRowId(child.id) && qty > 0;
  const qtyHtml = showQty
    ? `<span class="handbook-hub-qty"> (${qty})</span>`
    : "";
  return `<li><a class="handbook-hub-link" href="${escapeHtml(child.href)}">${escapeHtml(child.label)}${qtyHtml}</a></li>`;
}

function childHubLinkLineHtml(
  child: SidebarRow,
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  const qty = countDescendantConcepts(childIndex, child.id);
  const showQty = !isConceptRowId(child.id) && qty > 0;
  const qtyHtml = showQty
    ? `<span class="handbook-hub-qty"> (${qty})</span>`
    : "";
  return `<div class="handbook-hub-line text-base"><a class="handbook-hub-link" href="${escapeHtml(child.href)}">${escapeHtml(child.label)}${qtyHtml}</a></div>`;
}

function childListItemsHtml(
  children: readonly SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  return children
    .map((child) => childListItemHtml(child, childIndex))
    .join("");
}

const HUB_LIST_CLASS =
  "handbook-hub-list not-prose list-disc pl-5 text-base";

const HUB_CLUSTER_WRAP_CLASS =
  "handbook-hub-sectioned handbook-hub-sectioned--cluster-wrap";

function hubWrapUnitsForList(
  headingHtml: string,
  sectionKids: readonly SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string[] {
  return [
    `<div class="handbook-hub-wrap-unit handbook-hub-wrap-unit--subject-start">${headingHtml}<ul class="${HUB_LIST_CLASS} mt-0">${childListItemsHtml(sectionKids, childIndex)}</ul></div>`,
  ];
}

/** Sectioned hubs: one pack unit per child link so columns can share a section. */
function hubWrapUnitsForSectionedSection(
  headingHtml: string,
  sectionKids: readonly SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string[] {
  const units: string[] = [];
  for (let i = 0; i < sectionKids.length; i++) {
    const child = sectionKids[i];
    if (i === 0) {
      const li = childListItemHtml(child, childIndex);
      units.push(
        `<div class="handbook-hub-wrap-unit handbook-hub-wrap-unit--subject-start">${headingHtml}<ul class="${HUB_LIST_CLASS} mt-0">${li}</ul></div>`,
      );
    } else {
      const line = childHubLinkLineHtml(child, childIndex);
      units.push(
        `<div class="handbook-hub-wrap-unit handbook-hub-wrap-unit--subject-continued">${line}</div>`,
      );
    }
  }
  return units;
}

function hubFlatHeadingHtml(title: string): string {
  return `<h2 class="handbook-hub-section-title text-xl font-semibold tracking-tight">${escapeHtml(title)}</h2>`;
}

/** Flat hub — section title + cluster-wrap lists (matches sectioned subject hubs). */
export function hubFlatPageHtml(
  title: string,
  children: SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  if (children.length === 0) {
    return `<article>${hubFlatHeadingHtml(title)}<p class="text-sm text-muted-foreground">No topics yet.</p></article>`;
  }
  const heading = hubFlatHeadingHtml(title);
  const units = hubWrapUnitsForList(heading, children, childIndex);
  return `<article class="${HUB_CLUSTER_WRAP_CLASS}">${units.join("")}</article>`;
}

function hubHtml(
  title: string,
  children: SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  return hubFlatPageHtml(title, children, childIndex);
}

function sectionedSubjectHeadingHtml(section: SidebarRow): string {
  return `<h2 class="handbook-hub-section-title text-xl font-semibold tracking-tight"><a class="handbook-hub-section-link" href="${escapeHtml(section.href)}">${escapeHtml(section.label)}</a></h2>`;
}

/** Sectioned hub: subject heading + one wrap unit per child link (packer fills columns). */
export function sectionedHubHtml(
  title: string,
  sections: SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  if (sections.length === 0) {
    return hubHtml(title, sections, childIndex);
  }
  const units: string[] = [];
  for (const section of sections) {
    const sectionKids = sidebarChildrenIndexed(childIndex, section.id);
    const heading = sectionedSubjectHeadingHtml(section);

    if (sectionKids.length === 0) {
      const qty = countDescendantConcepts(childIndex, section.id);
      const qtyHtml =
        qty > 0 ? `<span class="handbook-hub-qty"> (${qty})</span>` : "";
      units.push(
        `<div class="handbook-hub-wrap-unit handbook-hub-wrap-unit--subject-start">${heading}<ul class="${HUB_LIST_CLASS} mt-0"><li><a class="handbook-hub-link" href="${escapeHtml(section.href)}">${escapeHtml(section.label)}${qtyHtml}</a></li></ul></div>`,
      );
      continue;
    }

    units.push(...hubWrapUnitsForSectionedSection(heading, sectionKids, childIndex));
  }
  return `<article class="${HUB_CLUSTER_WRAP_CLASS}">${units.join("")}</article>`;
}

function hubHtmlForLayout(
  layout: HubLayout | undefined,
  title: string,
  children: SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
): string {
  if (layout === "sectioned") {
    return sectionedHubHtml(title, children, childIndex);
  }
  return hubHtml(title, children, childIndex);
}

/** Topic hub heading: catalog `row.label`, not necessarily markdown file `#` title. */
export function topicHtml(
  topic: ParsedTopic,
  children: SidebarRow[],
  childIndex: Map<string | null, SidebarRow[]>,
  heading?: string,
): string {
  const title = heading ?? topic.title;
  return hubFlatPageHtml(title, children, childIndex);
}

export function conceptBodyShellHtml(bodyHtml: string): string {
  return `<div class="concept-detail-body-scroll"><div class="concept-body concept-body--detail-top">${bodyHtml}</div></div>`;
}

export function conceptHtml(title: string, bodyHtml: string): string {
  return `<article class="concept-detail-article"><h1>${escapeHtml(title)}</h1>${conceptBodyShellHtml(bodyHtml)}</article>`;
}

/** Notes search corpus — outline `searchText` only (no full concept render). */
export function buildNoteSearchEntries(
  rows: readonly SidebarRow[],
  parsedByBasename: Map<string, ParsedTopic>,
): NoteSearchEntry[] {
  const noteSearch: NoteSearchEntry[] = [];
  for (const row of rows) {
    const match = /^concept:([^:]+):(.+)$/.exec(row.id);
    if (!match) {
      continue;
    }
    const basename = match[1]!;
    const conceptId = match[2]!;
    const parsed = parsedByBasename.get(basename);
    const concept = parsed?.concepts.find((c) => c.id === conceptId);
    if (!concept) {
      continue;
    }
    const title = concept.titleSearchText?.trim() || concept.title;
    noteSearch.push({
      rowId: row.id,
      href: row.href,
      section: row.section,
      blob: noteSearchBlob(title, concept.searchText),
      bodyBlob: noteBodyBlob(concept.searchText),
    });
  }
  return noteSearch;
}

export function buildSidebarFromCatalog(
  catalog: CatalogNode[],
  parsedByBasename: Map<string, ParsedTopic>,
  locale: ContentLocale,
): CatalogNavBuild {
  const drafts: SidebarRowDraft[] = [];
  const pages: HandbookPage[] = [];
  const ordered = [...catalog].sort((a, b) => a.step - b.step);

  for (const node of ordered) {
    let label = catalogLabel(node.label, locale);
    if (node.markdownBasename) {
      const parsed = parsedByBasename.get(node.markdownBasename);
      if (parsed?.title && node.id.startsWith("subj:")) {
        label = parsed.title;
      }
    }

    drafts.push({
      id: node.id,
      step: node.step,
      label,
      parentId: node.parentId,
      section: node.section,
      segment: node.segment,
    });

    if (
      node.markdownBasename &&
      !isCatalogHubMarkdown(node.markdownBasename, node.segment)
    ) {
      const parsed = parsedByBasename.get(node.markdownBasename);
      if (!parsed) {
        throw new Error(
          `buildSidebarFromCatalog: missing parse for ${node.markdownBasename}`,
        );
      }

      const groupSlugsInTopic = new Set(
        parsed.concepts
          .map((c) => (c.group ? slugify(c.group) : null))
          .filter((s): s is string => s !== null),
      );
      const singleGroupInTopic = groupSlugsInTopic.size === 1;

      const groupRowId = new Map<string, string>();
      for (const concept of parsed.concepts) {
        const groupSlug = concept.group ? slugify(concept.group) : null;
        let parentId = node.id;

        if (groupSlug) {
          const groupLabel = sidebarGroupLabel(concept.group!);
          const skipGroupRow =
            singleGroupInTopic || navLabelsMatch(groupLabel, label);
          if (!skipGroupRow) {
            let groupId = groupRowId.get(groupSlug);
            if (!groupId) {
              groupId = `grp:${node.id}:${groupSlug}`;
              groupRowId.set(groupSlug, groupId);
              drafts.push({
                id: groupId,
                step: 4,
                label: groupLabel,
                parentId: node.id,
                section: node.section,
                segment: groupSlug,
              });
            }
            parentId = groupId;
          }
        }

        drafts.push({
          id: `concept:${node.markdownBasename}:${concept.id}`,
          step: 5,
          label: concept.title,
          parentId,
          section: node.section,
          segment: concept.id,
        });
      }
    }
  }

  const flattenedDrafts = flattenSingletonNavDrafts(drafts);
  const hubLayoutByNodeId = new Map<string, HubLayout>(
    ordered.flatMap((node) =>
      node.hubLayout ? [[node.id, node.hubLayout] as const] : [],
    ),
  );
  const rows = materializeSidebarRows(flattenedDrafts).map((row) => {
    const hubLayout = hubLayoutByNodeId.get(row.id);
    return hubLayout ? { ...row, hubLayout } : row;
  });
  const rowById = new Map(rows.map((row) => [row.id, row]));
  const childIndex = buildChildrenIndex(rows);

  function childrenOf(id: string): SidebarRow[] {
    return sidebarChildrenIndexed(childIndex, id);
  }

  for (const node of ordered) {
    const row = rowById.get(node.id);
    if (!row) {
      continue;
    }
    const layout = hubLayoutByNodeId.get(node.id);
    if (node.markdownBasename) {
      const parsed = parsedByBasename.get(node.markdownBasename);
      if (parsed) {
        const kids = childrenOf(node.id);
        const html = isCatalogHubMarkdown(node.markdownBasename, node.segment)
          ? hubHtmlForLayout(layout, row.label, kids, childIndex)
          : layout === "sectioned"
            ? sectionedHubHtml(row.label, kids, childIndex)
            : topicHtml(parsed, kids, childIndex, row.label);
        pages.push({
          href: row.href,
          title: row.label,
          html,
        });
      }
    } else {
      const kids = childrenOf(node.id);
      let title = row.label;
      let html = hubHtmlForLayout(layout, row.label, kids, childIndex);
      if (kids.length === 1 && !isTrackSidebarRowId(node.id)) {
        const loneKid = kids[0];
        // Keep subject hub when the only child is still a sidebar cluster row.
        if (!loneKid.id.startsWith("clu:")) {
          const loneChild = ordered.find((n) => n.id === loneKid.id);
          if (loneChild?.markdownBasename) {
            const parsed = parsedByBasename.get(loneChild.markdownBasename);
            const childRow = rowById.get(loneChild.id);
            if (parsed && childRow) {
              title = childRow.label;
              html = topicHtml(
                parsed,
                childrenOf(loneChild.id),
                childIndex,
                childRow.label,
              );
            }
          }
        }
      }
      pages.push({
        href: row.href,
        title,
        html,
      });
    }
  }

  for (const draft of flattenedDrafts) {
    const row = rowById.get(draft.id);
    if (!row) {
      continue;
    }
    if (draft.id.startsWith("grp:")) {
      pages.push({
        href: row.href,
        title: draft.label,
        html: hubFlatPageHtml(draft.label, childrenOf(draft.id), childIndex),
      });
      continue;
    }

    const match = /^concept:([^:]+):(.+)$/.exec(draft.id);
    if (!match) {
      continue;
    }
    const basename = match[1];
    const conceptId = match[2];
    const parsed = parsedByBasename.get(basename);
    const concept = parsed?.concepts.find((c) => c.id === conceptId);
    if (!concept) {
      continue;
    }
    pages.push({
      href: row.href,
      title: concept.title,
      html: conceptHtml(concept.title, concept.html),
    });
  }

  const pageByHref = new Map(pages.map((page) => [page.href, page]));
  let noteSearchMemo: NoteSearchEntry[] | undefined;
  const getNoteSearch = (): readonly NoteSearchEntry[] => {
    noteSearchMemo ??= buildNoteSearchEntries(rows, parsedByBasename);
    return noteSearchMemo;
  };
  return { rows, pages, pageByHref, getNoteSearch };
}
