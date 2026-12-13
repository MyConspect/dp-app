# DevPrimer

Browse-only developer study & interview handbook. Conspect markdown lives in `resources/en` and `resources/ru` (same basenames — see `.cursor/rules/locale-sync.mdc`) and is turned into static pages at build time. Edit notes in the separate **[mc-content](https://github.com/DevPrimer/mc-content)** repo (or a local `resources/` tree). This app repo gitignores `resources/`; Vercel and CI shallow-clone mc-content at build time (`scripts/ensure-resources.ts`).

Live site: [https://devprimer-myconspect-host.vercel.app](https://devprimer-myconspect-host.vercel.app) (Vercel project **devprimer**, team **MyConspect Host** — `myconspect-host`). [myconspect-nine.vercel.app](https://myconspect-nine.vercel.app) still aliases the same deployment. Plain [devprimer.vercel.app](https://devprimer.vercel.app) is a different project on another Vercel account (not yours to move). Legacy [myconspect.vercel.app](https://myconspect.vercel.app) is the old personal-team project.

Useful study links: [roadmap.sh](https://roadmap.sh/), [StackBlitz](https://stackblitz.com/), [GitNation](https://portal.gitnation.org/). Extra intro notes from the old Core README are in `resources/en/0_intro.md`.

## Routes

- `/` — Conspect home (same content as `/conspect`)
- `/conspect`, `/interviews` — section hubs
- `/conspect/frontend`, … — track and topic trails (no `/en` URL prefix)
- `/en/:path*` and `/ru/:path*` — temporary redirects to the locale-less path

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## E2E (sidebar)

Cypress checks real sidebar clicks (cluster open/close, hash, scroll). Production server on port 3456:

```bash
npm run build
npm run test:e2e
```

Interactive:

```bash
npm run build
npm run start:e2e
npm run cypress:open
```

## Content

Topic files are `resources/en/*_*.md` and `resources/ru/*_*.md` (same basenames). The public catalog is `lib/catalog`. Files not listed there (personal notes, link hubs) are not published. Locale sync rules: `.cursor/rules/locale-sync.mdc`.

How to split: **track** → optional **subject** (HTML, CSS, JavaScript, React, …) → **cluster** (Core / Browser / Additional, or subject-specific names) → **topic** (one markdown file / one page) → **concept** (one `<details>` accordion). Rules and examples: `/instructions`.

Set `NEXT_PUBLIC_SITE_URL` (no trailing slash) for absolute sitemap and robots URLs in production. On Vercel, production URL is inferred when that env is unset.

## CI/CD

### Study notes on deploy (mc-app + [mc-content](https://github.com/DevPrimer/mc-content))

Notes live in **mc-content** (`en/` + `ru/` at repo root, or the same under `resources/`). **GitHub Actions** shallow-clones `https://github.com/MyConspect/mc-content.git` during `check` / `deploy` (see `.github/workflows/ci.yml`). Set a read token on **MyConspect/mc-app**:

| Secret / variable       | Required | Purpose                                                                                                   |
| ----------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| `MC_CONTENT_PAT`        | Yes*     | PAT with **Contents: read** on **mc-content** (used by CI checkout).                                      |
| `RESOURCES_GIT_TOKEN`   | Fallback | Same as `MC_CONTENT_PAT` if you already use this name; CI accepts either secret.                         |
| `MC_CONTENT_DEPLOY_KEY` | Optional | Read-only deploy key (SSH) for Vercel/local clone scripts — **not** wired in `ci.yml` today.               |
| `RESOURCES_GIT_REF`     | No       | Branch or tag (default `main`). Optional repo secret.                                                     |

\*Fine-grained PAT: select **MyConspect/mc-content**, **Contents: read**; authorize **SSO** for MyConspect if your org requires it. Classic PAT: `repo` scope. The bot user must have read access to **mc-content**.

```bash
gh secret set MC_CONTENT_PAT --repo MyConspect/mc-app
# paste PAT at prompt
```

Fork PRs cannot use repository secrets — push a branch on **MyConspect/mc-app** instead of opening a PR from a fork.

On [Vercel](https://vercel.com/docs/projects/environment-variables) (Production + Preview), set `RESOURCES_GIT_URL`, and `RESOURCES_GIT_TOKEN` if the notes repo is private:

| Variable              | Required | Purpose                                                              |
| --------------------- | -------- | -------------------------------------------------------------------- |
| `RESOURCES_GIT_URL`   | Yes      | HTTPS clone URL, e.g. `https://github.com/DevPrimer/mc-content.git` |
| `RESOURCES_GIT_TOKEN` | No       | PAT with repo read access                                            |
| `RESOURCES_GIT_REF`   | No       | Branch or tag (default `main`)                                       |

Do **not** set `MYCONSPECT_NOTES_ROOT` or `DEVPRIMER_NOTES_ROOT` on the Vercel project. Those are for local dev and CI; at runtime the app reads bundled `resources/` from the deployment. If those vars are set on Vercel, `/` may still work (static home) while every other handbook URL returns 500.

### Vercel target: MyConspect Host (Hobby)

Production should ship to the **[devprimer](https://vercel.com/myconspect-host/devprimer)** project on team **[MyConspect Host](https://vercel.com/myconspect-host)** (`devprimer-myconspect-host.vercel.app`), not the old personal `myconspect` project.

**One-time setup on Vercel**

1. [myconspect-host](https://vercel.com/myconspect-host) → project **devprimer** → **Connect Git Repository** → **`MyConspect/mc-app`**, production branch **`main`**.
2. GitHub → **MyConspect** org → **GitHub Apps** → **Vercel** → grant access to **mc-app**.
3. Copy **Team ID**: [Team Settings → General](https://vercel.com/myconspect-host/~/settings) (starts with `team_`).
4. Copy **Project ID**: [Project Settings → General](https://vercel.com/myconspect-host/devprimer/settings) (starts with `prj_`).
5. **Environment variables** on that project (Production + Preview): `RESOURCES_GIT_URL` = `https://github.com/MyConspect/mc-content.git`, plus `RESOURCES_GIT_TOKEN` if the repo is private. Optionally `NEXT_PUBLIC_SITE_URL` = `https://devprimer-myconspect-host.vercel.app` (no trailing slash).

**GitHub Actions secrets** on **MyConspect/mc-app** (`.github/workflows/ci.yml` `deploy` job on push to `main`):

| Secret              | Required | Purpose                                                                      |
| ------------------- | -------- | ---------------------------------------------------------------------------- |
| `VERCEL_TOKEN`      | Yes      | **Classic** [personal token](https://vercel.com/account/tokens) (OAuth CLI login cannot mint tokens). Must access **MyConspect Host**. |
| `VERCEL_ORG_ID`     | Yes      | Team ID from step 3 (`team_…`)                                               |
| `VERCEL_PROJECT_ID` | Yes      | Project ID from step 4 (`prj_…`)                                             |

```bash
gh secret set VERCEL_TOKEN --repo MyConspect/mc-app
gh secret set VERCEL_ORG_ID --repo MyConspect/mc-app
gh secret set VERCEL_PROJECT_ID --repo MyConspect/mc-app
```

**MyConspect Host** IDs (Dec 2026): `VERCEL_ORG_ID` = `team_Ia5xRRpqRlz8CSpumoyU8AGO`, `VERCEL_PROJECT_ID` = `prj_Z8dVkHjDkoZc89KIOoc4E2Gq78Lw`. Legacy `team_rQid9ofaphV3xSDDgz4HNRBa` / `prj_l3xAcgdWkUfVoouKCs0zd1ZLNARW` were the old personal-team project.

After `check` passes on a push to `main`, the workflow runs `vercel build --prod` and `vercel deploy --prebuilt --prod --archive=tgz`. The **`--archive=tgz`** flag is required on Hobby: a plain prebuilt upload ships thousands of traced files (~3.6GB for this app) and hits Vercel’s **`api-upload-free`** limit (5000 files / 24h). This works even when the Vercel **Git** integration is mislinked after an org transfer. Once Git deploys reliably again, you can remove the `deploy` job to avoid duplicate production builds.

`prebuild` / `predev` run `tsx scripts/ensure-resources.ts`: if `resources/en/` already has markdown (your machine), nothing is downloaded; otherwise the script shallow-clones the notes repo.

### Content-only updates (mc-content without mc-app code changes)

1. Push to **[mc-content](https://github.com/MyConspect/mc-content)** `main` (or the branch in `RESOURCES_GIT_REF`).
2. Redeploy **mc-app** (push an empty commit, merge to `main`, or redeploy in Vercel). CI resolves the notes commit SHA and caches `resources/` + `public/search-index/` under that SHA.
3. **Prebuild is incremental:** only tracks whose markdown files changed get a new `public/search-index/<locale>/<track>.json`. Unchanged tracks are reused. `ensure-resources` skips re-cloning when the cached tree already matches `CONTENT_REVISION`. Sidebar outline audit skips when nothing changed.

`next build` still compiles every static route — that is required for the current static handbook. Parser output per page is cached in-process by file mtime during the build.

Force a full regen (local or CI): `FULL_CONTENT_BUILD=1 npm run build`.

GitHub Actions:

- `.github/workflows/ci.yml` — `npm ci`, lint, tests, `check-order`, production build, Cypress sidebar E2E on push and PRs to `main` / `dev`; on **push to `main`**, deploys production to Vercel after `check` (needs `VERCEL_*` secrets below)
- `.github/workflows/check-conspect.yml` — scheduled source URL audit (same secrets)

Optional [Vercel GitHub integration](https://vercel.com/docs/git/vercel-for-github) previews: PRs to **`MyConspect/mc-app`** can get preview URLs once Git is connected. **`vercel.json`** disables Git deploys except on **`main`** to reduce duplicate production builds while the **`deploy`** job is enabled.

### Production not updating after pushes to `main`

**Symptom:** GitHub Actions on `main` succeed, but [devprimer on MyConspect Host](https://vercel.com/myconspect-host/devprimer) shows no new deployments.

**Checks:**

1. `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID` on **MyConspect/mc-app** must match **myconspect-host**, not the old team/project.
2. Vercel → **myconspect** → **Settings → Git** — repository **`MyConspect/mc-app`**, branch **`main`**.
3. Re-run the **`deploy`** workflow job or push an empty commit after fixing secrets.

**Reliable path today:** the **`deploy`** job on `main` (needs all three `VERCEL_*` secrets). It uses **`vercel deploy --prebuilt --prod --archive=tgz`** (required on Hobby).

**If deploy logs show `api-upload-free`:** stop retrying `vercel deploy --prebuilt --prod` without `--archive=tgz`; wait until the 24h window resets, then redeploy with `--archive=tgz` or re-run the **`deploy`** job on `main`.
