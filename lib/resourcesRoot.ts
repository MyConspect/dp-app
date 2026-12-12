import path from "node:path";

/** Bundled study notes under the app root (CI/Vercel). */
export function bundledResourcesRoot(): string {
  return path.join(process.cwd(), "resources");
}

/**
 * Study notes root: directory containing `en/` and `ru/` (or legacy flat `*.md`).
 * Default: `<app>/resources`. Dev: `DEVPRIMER_NOTES_ROOT=../mc-content`.
 */
export function notesRootFromEnv(): string | undefined {
  const next = process.env.DEVPRIMER_NOTES_ROOT?.trim();
  if (next) {
    return next;
  }
  return process.env.MYCONSPECT_NOTES_ROOT?.trim();
}

export function resourcesRoot(): string {
  const raw = notesRootFromEnv();
  if (raw) {
    return path.resolve(/* turbopackIgnore: true */ process.cwd(), raw);
  }
  return bundledResourcesRoot();
}