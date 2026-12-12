import type { SidebarRowDraft } from "@/lib/nav/build-sidebar-rows";
import { isConceptRowId } from "@/lib/nav/row-id";

function isGroupDraftId(id: string): boolean {
  return id.startsWith("grp:");
}

function isFlattenableTopicParentId(id: string): boolean {
  return (
    id.startsWith("clu:") ||
    id.startsWith("subj:") ||
    id.startsWith("int-clu:") ||
    id.startsWith("int-subj:")
  );
}

function childrenOf(
  drafts: readonly SidebarRowDraft[],
  parentId: string,
): SidebarRowDraft[] {
  return drafts.filter((d) => d.parentId === parentId);
}

/**
 * One concept under a topic or group → single sidebar leaf (no folder + "(1)" hub).
 */
export function flattenSingletonNavDrafts(
  drafts: SidebarRowDraft[],
): SidebarRowDraft[] {
  let next = [...drafts];

  for (const grp of next.filter((d) => isGroupDraftId(d.id))) {
    const concepts = childrenOf(next, grp.id).filter((c) =>
      isConceptRowId(c.id),
    );
    if (concepts.length !== 1) {
      continue;
    }
    const concept = concepts[0]!;
    next = next.filter((d) => d.id !== grp.id);
    next = next.map((d) =>
      d.id === concept.id ? { ...d, parentId: grp.parentId } : d,
    );
  }

  let progress = true;
  while (progress) {
    progress = false;
    for (const parent of [...next]) {
      if (
        isConceptRowId(parent.id) ||
        isGroupDraftId(parent.id) ||
        !isFlattenableTopicParentId(parent.id)
      ) {
        continue;
      }
      const kids = childrenOf(next, parent.id);
      if (kids.length !== 1) {
        continue;
      }
      const only = kids[0]!;
      if (!isConceptRowId(only.id)) {
        continue;
      }
      // Keep catalog hubs that group distinct child slugs (Reference, Utility Types, Everyday Types).
      if (
        only.segment !== parent.segment &&
        new Set(["reference", "utility-types", "types"]).has(parent.segment)
      ) {
        continue;
      }

      next = next.filter((d) => d.id !== parent.id);
      next = next.map((d) =>
        d.id === only.id
          ? {
              ...d,
              parentId: parent.parentId,
              segment: parent.segment,
              label: parent.label,
            }
          : d,
      );
      progress = true;
      break;
    }
  }

  return next;
}