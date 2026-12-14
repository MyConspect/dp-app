# Handbook verification

Run from `dp-app`. Set content root for catalog-backed scripts:

```bash
export MYCONSPECT_NOTES_ROOT=../dp-content
```

| Command | Purpose |
|---------|---------|
| `npm run verify:pages` | Every nav `href` resolves; hub HTML sanity |
| `npm run audit:nav-steps` | Sidebar step/parent rules; catalog build |
| `npm run audit:catalog` | Catalog snapshot drift |
| `npm run audit:concept-pager` | Concept prev/next neighbors |
| `npm run audit:note-links` | Cross-file note link resolution (reports failures) |
| `npm run lint` | ESLint |
| `npm test` | Unit tests for `lib/nav` tree/search/index |

## CI (GitHub Actions `check` job)

Runs on push/PR to `main` and `dev` with `dp-content` cloned beside the app (`MYCONSPECT_NOTES_ROOT`).

| Command | Gates CI? |
|---------|-----------|
| `npm test` | Yes |
| `npm run audit:nav-steps` | Yes |
| `npm run audit:catalog` | Yes |
| `npm run audit:concept-pager` | Yes |
| `npm run verify:pages` | Yes |
| `npm run audit:note-links` | No (`continue-on-error`) — many legacy unresolved targets in dp-content |
| `npm run lint` | Yes |
| `npm run build` | Yes |

Cypress E2E is not wired in this repo (no `cypress/` or npm scripts). Use manual smoke URLs below until E2E is restored.

## Audit snapshot (2026-12-13)

| Script | Result | Notes |
|--------|--------|-------|
| `verify:pages` | should pass | Subject checks descendant concepts; concept `pageByHref.title` = nav label |
| `audit:nav-steps` | should pass | Step 5 parent + step 5 child allowed when depth is clamped |
| `audit:catalog` | pass | |
| `audit:concept-pager` | pass | |
| `audit:note-links` | informational | Many unresolved legacy basename targets in dp-content |
| `lint` | pass after `sectioned-hub-pack` prefer-const fix | |

Sidebar empty state: if `findSectionRootId` returns null (broken nav build), the tree renders no rows.

## Manual smoke URLs

- `/conspect` — sectioned hub main column
- `/conspect/frontend` — track hub
- `/interviews` / `/interviews/databases` — no redirect to `/sql` (track hub stays on databases path)
- Deep leaf — any concept URL from nav with `verify:pages` OK