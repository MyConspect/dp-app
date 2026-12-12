/** One-time read from `legacyKey` into `newKey` when the new key is unset. */
export function migrateLocalStorageItem(
  legacyKey: string,
  newKey: string,
): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const current = window.localStorage.getItem(newKey);
    if (current !== null) {
      return current;
    }
    const legacy = window.localStorage.getItem(legacyKey);
    if (legacy === null) {
      return null;
    }
    window.localStorage.setItem(newKey, legacy);
    window.localStorage.removeItem(legacyKey);
    return legacy;
  } catch {
    return null;
  }
}