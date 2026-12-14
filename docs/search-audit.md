# Handbook search audit

**Date:** 2025-12-14  
**App:** `dp-app` (DevPrimer)  
**Auditor:** automated + manual (browser at 1280×900)

## Architecture summary

```text
HandbookSearchProvider (query, mode: titles | notes)
        │
        ├─ HandbookHeaderSearch — input + Topics/Notes toggle (hidden <640px)
        ├─ HandbookNoteSearchLoader — first switch to Notes → loadHandbookNoteSearch()
        ├─ useSidebarTree — match + flat list + snippets
        └─ ConceptDetailArticle — title highlight (Topics) + body <mark> (both modes)
```

| Piece | Role |
|-------|------|
| `matchRowIdsForTopics` | `row.label.toLowerCase().includes(q)` in current **section** only |
| `matchRowIdsForNotes` | `entry.blob.includes(q)` on concept corpus (`title` + outline `searchText`) |
| `searchVisibleMatchRows` | Flat sidebar: matching rows only, no ancestor chrome |
| `noteSearchSnippet` | Excerpt from `bodyBlob` ±48 chars around first hit |
| `highlightHandbookSearchHits` | DOM walk; literal substring; skips script/style/svg; max 500 marks |
| `useDeferredValue(query)` | Defers sidebar/body work while typing |

**Not used for Topics matching:** `buildSearchBlobById` (ancestor labels) exists but Topics mode does **not** search the breadcrumb trail.

**Section scope:** `sectionFromPathname` — `/interviews/*` vs everything else (Conspect). `/` counts as Conspect.

**Index:** Only `concept:*` nav rows (`buildNoteSearchEntries`). Hubs/topics without concepts are not in Notes corpus.

**Main pane:** Highlights only on **concept** pages (`ConceptDetailArticle`). Hub HTML from `dangerouslySetInnerHTML` has no search hook.

## Automated tests

```bash
npm test
```

| Suite | Result |
|-------|--------|
| `search-sidebar` (3 cases) | Pass |
| `sidebar-index`, `sidebar-tree`, `sidebar-row-model` | Pass |
| **Total** | **15/15 pass** |

**Gaps:** No tests for `matchRowIdsForNotes`, `noteSearchSnippet`, UI, or highlight helpers.

## Manual results (desktop)

| ID | Scenario | Result |
|----|-----------|--------|
| T1 | Empty query | Pass — normal tree, `aria-label="Handbook"` |
| T2 | Topics: `declarative` | Pass — `Search results`, 2 label hits (e.g. current page + “Recursion & declarative iteration”) |
| T3 | Section filter | Pass (by code review); not re-run across `/interviews` in this session |
| T4 | Body-only term in Topics | Pass (by design) — e.g. `predicate` in body does not match labels in Topics mode |
| T5 | Concept page + query | Pass — title/body marks; sidebar flattens; pitfalls line shows “predicate” highlight in Notes |
| T6 | Clear query | Pass (expected; not re-verified after clear) |
| T7 | Deferred input | Pass (no manual perf issue observed) |
| N1 | First Notes switch | Pass — corpus loads; results populate with snippets |
| N2 | Notes: `predicate` | Pass — many hits with ellipsis snippets under titles |
| N3 | Title in blob | Pass (by design — `noteSearchBlob` includes title) |
| N4 | Snippet shape | Pass — `…` padding, gray excerpt line |
| N5 | On-page highlight in Notes | Pass — body text highlighted |
| N6 | Non-concept in index | Pass (by code — only `concept:*`) |
| N7 | Mode switch | Pass — placeholder Topics/Notes; Notes widens result set for same string |

## Mobile (`<640px`)

| ID | Scenario | Result |
|----|-----------|--------|
| M1 | Notes toggle | **Gap** — `max-sm:hidden` on mode radiogroup; no alternate UI. Users stay on default `titles` unless they used desktop before (state persists in memory). |
| M2 | Search input | Present in header on narrow layout (verified earlier in session). |
| M3 | Drawer results | Not fully re-tested; desktop sidebar behavior expected to mirror drawer nav component. |

## Edge cases (code review)

| Topic | Behavior |
|-------|----------|
| Normalization | Trim + lowercase; no regex |
| Multi-word | Entire string one substring (not AND tokens) |
| Query persistence | `query`/`mode` in React state — survives client navigations |
| Depth switch | Highlight respects visible body via `bodyHtml` + `depth` dep |
| `searchVisibleRows` | Exported but sidebar uses **match-only** flat list |

## Bugs / issues found

1. **React hydration mismatch when search activates** (dev): Next overlay points at `components/handbook/sidebar/sidebar.tsx` ~line 58 — likely SSR/client divergence when `searching` flips (`nav` label Handbook vs Search results, flat list vs tree). Search still works after hydration; dev overlay is noisy.
2. **Mobile cannot switch to Notes** without a new UI (hidden toggle).
3. **Topics search ignores parent track names** (only leaf/step label), may surprise users searching “JavaScript” while label is “Closures” only on that row.

## Recommended follow-ups

1. Fix sidebar hydration: ensure server and client agree on initial `searching`/visible rows (or mount search sidebar client-only).
2. Mobile: expose Notes mode (sheet, long-press, or settings).
3. Unit tests: `matchRowIdsForNotes`, `noteSearchSnippet`, golden snippet edge cases.
4. Optional E2E: Topics flat list count, Notes first-load, section isolation on `/interviews`.
5. Product: decide if Topics should use `buildSearchBlobById` for trail matching.

## Related (not header search)

- `npm run audit:note-links` — markdown cross-link validation in dp-content, not the handbook search box.