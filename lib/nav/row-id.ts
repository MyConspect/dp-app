/** Parsed `concept:{basename}:{conceptId}` sidebar row id. */
export function parseConceptRowId(
  rowId: string,
): { basename: string; conceptId: string } | null {
  const match = /^concept:([^:]+):(.+)$/.exec(rowId);
  if (!match) {
    return null;
  }
  return { basename: match[1], conceptId: match[2] };
}

export function isConceptRowId(rowId: string): boolean {
  return parseConceptRowId(rowId) !== null;
}

/** Step-1 handbook tracks (Conspect + Interviews) — always keep a track hub page. */
export function isTrackSidebarRowId(rowId: string): boolean {
  return rowId.startsWith("int-track-") || rowId.startsWith("track-");
}
