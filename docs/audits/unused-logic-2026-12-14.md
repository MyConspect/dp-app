# Unused logic — 2026-12-14

`dp-app`, `dp-content`, `dp-agents`. Callers: imports, `package.json` scripts, and `.github/workflows/ci.yml`. A prompt or comment is not a caller.

`dp-agents` has no `.ts`, `.js`, `.mjs`, `.py`, or `.sh`. Nothing to delete there.

## Start list

| Path | Kind | Search | Verdict |
| ---- | ---- | ------ | ------- |
| `dp-content/_tmp_fill_gfe_gaps.py` | file | Filename only in this file, `prompt-health-audit.md`, `prompt-unused-logic.md`, and `health-2026-12-14.md`. It imports missing `_tmp_expand_gfe_2yoe.py`. | **delete** — scratch generator, nothing calls it. |
| `dp-content/_tmp_fill_js_iq.py` | file | Filename only in the same docs. `ROOT` is `/Users/radomir/Documents/business/mc-agents/mc-content`. | **delete** — same. |
| `dp-app/lib/nav/lock/index.ts` | file | No import of `@/lib/nav/lock` or `lock/index`. | **delete** — barrel. Tests and `audit-nav-steps.ts` import `sidebar-test-data` directly. |
| `dp-app/lib/nav/lock/example-production-pipeline.ts` | file | Importers: `lock/index.ts` and `lock/shape-examples.ts` only. | **delete** — example nav. Production uses `lib/catalog` and `lib/parse`. |
| `dp-app/lib/nav/lock/shape-examples.ts` | file | No importer. | **delete** — sketches for that example. |
| `dp-app/scripts/smoke-nav-build.mjs` | file | No `package.json` script, no CI step, no import. | **delete** — prints row counts. `audit:nav-steps` and `verify:pages` already check the nav. |
| `dp-app/scripts/audit-md-title-twins.ts` | file | Not in `package.json`, `docs/verify.md`, or CI. | **keep** — compares markdown H1 to cluster titles and lists intro summaries. `audit:catalog` checks map keys and file existence, not titles. |
| `dp-app/scripts/drop-unpublished-note-links.ts` | file | Not on disk. | **keep** — already gone. Health audit: cross-file link failures are 0. |

`lib/nav/lock/sidebar-test-data.ts` stays. Importers: `scripts/audit-nav-steps.ts`, `sidebar-tree.test.ts`, `sidebar-index.test.ts`, `search-sidebar.test.ts`.

## Other exports with one hit (the declaration)

| Path | Kind | Search | Verdict |
| ---- | ---- | ------ | ------- |
| `components/assets/icons/footer-social.tsx` `BookIcon` | export | Name only on the function. `GitHubIcon` and `LinkedInIcon` stay. | **delete** |
| `lib/ui/sidebar-collapsed.ts` `readSidebarCollapsed` | export | Name only on the function. `writeSidebarCollapsed` is called from `handbook-sidebar-collapse-context.tsx`. | **delete** — the read never runs, so removing it leaves behavior the same. |
| `lib/parse/pros-cons.ts` `transformProsConsTables` | export | Name only on the function. `table-scroll.ts` calls `transformProsConsTable` and `isProsConsTable`. | **delete** |
| `lib/nav/sidebar-index.ts` `resolveHandbookSection`, `rowsInSection` | export | Each name only on its function. | **delete** |
| `lib/nav/bookmarks.ts` `bookmarksInSection`, `isBookmarked`, `clearBookmarksInSection` | export | Each name only on its function. `readBookmarks` / `toggleBookmark` stay. | **delete** |
| `lib/nav/build-nav-for-locale.ts` `clearHandbookNavProcessCache`, `getHandbookNoteSearch` | export | Each name only on its declaration. `getHandbookNav` stays. | **delete** |
| `lib/nav/note-hrefs.ts` `clearNoteHrefIndex` | export | Name only on the function. | **delete** |
| `lib/i18n/locales.ts` `isContentLocale` | export | Name only on the function. `CONTENT_LOCALES` stays. | **delete** |

Unused type exports (`Bookmark`, `NavIndexes`, `HandbookPage`, and others) stay. They are types, not running code.

## Removed

- `dp-content/_tmp_fill_gfe_gaps.py`
- `dp-content/_tmp_fill_js_iq.py`
- `dp-app/lib/nav/lock/index.ts`
- `dp-app/lib/nav/lock/example-production-pipeline.ts`
- `dp-app/lib/nav/lock/shape-examples.ts`
- `dp-app/scripts/smoke-nav-build.mjs`
- `BookIcon`, `readSidebarCollapsed`, `transformProsConsTables`, `resolveHandbookSection`, `rowsInSection`, `bookmarksInSection`, `isBookmarked`, `clearBookmarksInSection`, `clearHandbookNavProcessCache`, `getHandbookNoteSearch`, `clearNoteHrefIndex`, `isContentLocale`

No `.py` left under `dp-content`. `lib/nav/lock/` is only `sidebar-test-data.ts`. Code search for those names is empty. Prompts still name the old example pipeline; those lines are not callers.

After the deletes: `npm test` 15 pass, `eslint` 0, `audit:nav-steps` pass, `audit:catalog` pass, `audit:concept-pager` pass, `verify:pages` ok (3814 concepts), `next build` 0.
