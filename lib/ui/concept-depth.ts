import { migrateLocalStorageItem } from "@/lib/ui/migrate-local-storage-item";

export const CONCEPT_DEPTH_STORAGE_KEY = "devprimer.conceptDepth";
const CONCEPT_DEPTH_STORAGE_KEY_LEGACY = "myconspect.conceptDepth";

export type ConceptDepth = "quick" | "detailed";

const conceptDepthListeners = new Set<() => void>();

function notifyConceptDepthListeners(): void {
  for (const listener of conceptDepthListeners) {
    listener();
  }
}

export function subscribeConceptDepth(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  conceptDepthListeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === CONCEPT_DEPTH_STORAGE_KEY ||
      event.key === CONCEPT_DEPTH_STORAGE_KEY_LEGACY
    ) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    conceptDepthListeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function readConceptDepth(): ConceptDepth {
  if (typeof window === "undefined") {
    return "quick";
  }
  try {
    const stored =
      migrateLocalStorageItem(
        CONCEPT_DEPTH_STORAGE_KEY_LEGACY,
        CONCEPT_DEPTH_STORAGE_KEY,
      ) ?? window.localStorage.getItem(CONCEPT_DEPTH_STORAGE_KEY);
    return stored === "detailed" ? "detailed" : "quick";
  } catch {
    return "quick";
  }
}

export function writeConceptDepth(depth: ConceptDepth): void {
  try {
    window.localStorage.setItem(CONCEPT_DEPTH_STORAGE_KEY, depth);
    notifyConceptDepthListeners();
  } catch {
    /* storage blocked */
  }
}
