# DevPrimer

Browse-only developer study & interview handbook. Conspect markdown lives in `resources/en` and `resources/ru` (same basenames in both locales) and is turned into static pages at build time. Edit notes in the separate **[dp-content](https://github.com/MyConspect/dp-content)** repo (or a local `resources/` tree). This app repo gitignores `resources/`; Vercel and CI shallow-clone dp-content at build time (`scripts/ensure-resources.mjs`).

Live site: [https://devprimer-host.vercel.app](https://devprimer-host.vercel.app) (Vercel project **devprimer**, team **MyConspect Host** — `myconspect-host`). Also [devprimer-myconspect-host.vercel.app](https://devprimer-myconspect-host.vercel.app) and [myconspect-nine.vercel.app](https://myconspect-nine.vercel.app). Plain [devprimer.vercel.app](https://devprimer.vercel.app) is a different project on another Vercel account. Legacy [myconspect.vercel.app](https://myconspect.vercel.app) is the old personal-team project.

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

## Verification

Nav/catalog checks and manual smoke URLs: **[docs/verify.md](docs/verify.md)**. With `MYCONSPECT_NOTES_ROOT=../dp-content`:

```bash
npm test
npm run verify:pages
npm run audit:nav-steps
npm run audit:catalog
npm run audit:concept-pager
```

CI runs those (except `audit:note-links`, which is informational only — see verify doc).

## Content

Topic files are `resources/en/*_*.md` and `resources/ru/*_*.md` (same basenames). The public catalog is `lib/catalog`. Files not listed there (personal notes, link hubs) are not published. Locale sync: `en/` and `ru/` keep the same basenames.

How to split: **track** → optional **subject** (HTML, CSS, JavaScript, React, …) → **cluster** (Core / Browser / Additional, or subject-specific names) → **topic** (one markdown file / one page) → **concept** (one `<details>` accordion). Rules and examples: `/instructions`.

Set `NEXT_PUBLIC_SITE_URL` (no trailing slash) for absolute sitemap and robots URLs in production. On Vercel, production URL is inferred when that env is unset.

## CI/CD

### Study notes on deploy (dp-app + [dp-content](https://github.com/MyConspect/dp-content))

Notes live in **dp-content** (`en/` + `ru/` at repo root, or the same under `resources/`). **GitHub Actions** shallow-clones `https://github.com/MyConspect/dp-content.git` during `check` / `deploy` (see `.github/workflows/ci.yml`). Set a read token on **MyConspect/dp-app**:

| Secret / variable       | Required | Purpose                                                                                                   |
| ----------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| `DP_CONTENT_PAT`        | Yes*     | PAT with **Contents: read** on **dp-content** (used by CI checkout).                                      |
| `RESOURCES_GIT_TOKEN`   | Fallback | Same as `DP_CONTENT_PAT` if you already use this name; CI accepts either secret.                         |
| `DP_CONTENT_DEPLOY_KEY` | Optional | Read-only deploy key (SSH) for Vercel/local clone scripts — **not** wired in `ci.yml` today.               |
| `RESOURCES_GIT_REF`     | No       | Branch or tag (default `main`). Optional repo secret.                                                     |

\*Fine-grained PAT: select **MyConspect/dp-content**, **Contents: read**; authorize **SSO** for MyConspect if your org requires it. Classic PAT: `repo` scope. The bot user must have read access to **dp-content**.

```bash
gh secret set DP_CONTENT_PAT --repo MyConspect/dp-app
# paste PAT at prompt
```

Fork PRs cannot use repository secrets — push a branch on **MyConspect/dp-app** instead of opening a PR from a fork.

On [Vercel](https://vercel.com/docs/projects/environment-variables) (Production + Preview), set `RESOURCES_GIT_URL`, and `RESOURCES_GIT_TOKEN` if the notes repo is private:

| Variable              | Required | Purpose                                                              |
| --------------------- | -------- | -------------------------------------------------------------------- |
| `RESOURCES_GIT_URL`   | Yes      | HTTPS clone URL, e.g. `https://github.com/MyConspect/dp-content.git` |
| `RESOURCES_GIT_TOKEN` | No       | PAT with repo read access                                            |
| `RESOURCES_GIT_REF`   | No       | Branch or tag (default `main`)                                       |

Do **not** set `MYCONSPECT_NOTES_ROOT` or `DEVPRIMER_NOTES_ROOT` on the Vercel project. Those are for local dev and CI; at runtime the app reads bundled `resources/` from the deployment. If those vars are set on Vercel, `/` may still work (static home) while every other handbook URL returns 500.

### Vercel target: MyConspect Host (Hobby)

Production should ship to the **[devprimer](https://vercel.com/myconspect-host/devprimer)** project on team **[MyConspect Host](https://vercel.com/myconspect-host)** (`devprimer-host.vercel.app`), not the old personal `myconspect` project.

**One-time setup on Vercel**

1. [myconspect-host](https://vercel.com/myconspect-host) → project **devprimer** → **Connect Git Repository** → **`MyConspect/dp-app`**, production branch **`main`**.
2. GitHub → **MyConspect** org → **GitHub Apps** → **Vercel** → grant access to **dp-app**.
3. Copy **Team ID**: [Team Settings → General](https://vercel.com/myconspect-host/~/settings) (starts with `team_`).
4. Copy **Project ID**: [Project Settings → General](https://vercel.com/myconspect-host/devprimer/settings) (starts with `prj_`).
5. **Environment variables** on that project (Production + Preview): `RESOURCES_GIT_URL` = `https://github.com/MyConspect/dp-content.git`, plus `RESOURCES_GIT_TOKEN` if the repo is private. Optionally `NEXT_PUBLIC_SITE_URL` = `https://devprimer-host.vercel.app` (no trailing slash).

**Vercel OIDC for GitHub Actions** (`.github/workflows/ci.yml` `deploy` job on push to `main`) — preferred; no long-lived `VERCEL_TOKEN` secret.

1. **MyConspect Host** → [Add Vercel CLI OIDC policy](https://vercel.com/myconspect-host/~/settings/build-and-deployment?addOidcPolicy=vercel-cli) (required — without this, exchange returns **HTTP 400**):
   - GitHub account **MyConspect**, repository **`MyConspect/dp-app`**
   - Audience **`https://github.com/MyConspect`** (must match workflow `audience` input)
   - Workflow **`CI`** only if you restrict workflows (file `.github/workflows/ci.yml`, `name: CI`)
   - Commands: **`deploy`**, **`env pull (production)`**
   - Project: **devprimer**
   - Or run `./scripts/setup-vercel-oidc-policy.sh` after `vercel login` with an [Account Access Token](https://vercel.com/account/tokens)
2. **GitHub Actions variables** on **MyConspect/dp-app** (Settings → Secrets and variables → Actions → **Variables**):

| Variable            | Value |
| ------------------- | ----- |
| `VERCEL_ORG_ID`     | `team_Ia5xRRpqRlz8CSpumoyU8AGO` |
| `VERCEL_PROJECT_ID` | `prj_Z8dVkHjDkoZc89KIOoc4E2Gq78Lw` |

```bash
./scripts/sync-vercel-github-vars.sh
```

The deploy job uses [`vercel/authenticate-cli-action`](https://github.com/vercel/authenticate-cli-action) to exchange a GitHub OIDC token for a short-lived CLI token.

**Legacy fallback (local CLI / manual secret):** if you still use a personal [Account Access Token](https://vercel.com/account/tokens), `vercel login` does **not** create one — create it under Account → Tokens. Preflight with `./scripts/check-vercel-token.sh`, then `VERCEL_CLASSIC_TOKEN='…' ./scripts/sync-vercel-token-secret.sh`. `"invalidToken": true` means the token was revoked or was never an Account Access Token.

**MyConspect Host** IDs (Dec 2026): `VERCEL_ORG_ID` = `team_Ia5xRRpqRlz8CSpumoyU8AGO`, `VERCEL_PROJECT_ID` = `prj_Z8dVkHjDkoZc89KIOoc4E2Gq78Lw`. Legacy `team_rQid9ofaphV3xSDDgz4HNRBa` / `prj_l3xAcgdWkUfVoouKCs0zd1ZLNARW` were the old personal-team project.

After `check` passes on a push to `main`, the workflow runs `vercel build --prod` and `vercel deploy --prebuilt --prod --archive=tgz`. The **`--archive=tgz`** flag is required on Hobby: a plain prebuilt upload ships thousands of traced files (~3.6GB for this app) and hits Vercel’s **`api-upload-free`** limit (5000 files / 24h). This works even when the Vercel **Git** integration is mislinked after an org transfer. Once Git deploys reliably again, you can remove the `deploy` job to avoid duplicate production builds.

`prebuild` / `predev` run `tsx scripts/ensure-resources.ts`: if `resources/en/` already has markdown (your machine), nothing is downloaded; otherwise the script shallow-clones the notes repo.

### Content-only updates (dp-content without dp-app code changes)

1. Push to **[dp-content](https://github.com/MyConspect/dp-content)** `main` (or the branch in `RESOURCES_GIT_REF`).
2. Redeploy **dp-app** (push an empty commit, merge to `main`, or redeploy in Vercel). CI resolves the notes commit SHA and caches `resources/` + `public/search-index/` under that SHA.
3. **Prebuild is incremental:** only tracks whose markdown files changed get a new `public/search-index/<locale>/<track>.json`. Unchanged tracks are reused. `ensure-resources` skips re-cloning when the cached tree already matches `CONTENT_REVISION`. Sidebar outline audit skips when nothing changed.

`next build` still compiles every static route — that is required for the current static handbook. Parser output per page is cached in-process by file mtime during the build.

Force a full regen (local or CI): `FULL_CONTENT_BUILD=1 npm run build`.

GitHub Actions:

- `.github/workflows/ci.yml` — `npm ci`, `npm test`, nav/catalog audits, `verify:pages`, lint, production build on push and PRs to `main` / `dev`; on **push to `main`**, deploys production to Vercel after `check` (needs `VERCEL_*` secrets below)
- `.github/workflows/check-conspect.yml` — scheduled source URL audit (same secrets)

Optional [Vercel GitHub integration](https://vercel.com/docs/git/vercel-for-github) previews: PRs to **`MyConspect/dp-app`** can get preview URLs once Git is connected. **`vercel.json`** disables Git deploys except on **`main`** to reduce duplicate production builds while the **`deploy`** job is enabled.

### Production not updating after pushes to `main`

**Symptom:** GitHub Actions on `main` succeed, but [devprimer on MyConspect Host](https://vercel.com/myconspect-host/devprimer) shows no new deployments.

**Checks:**

1. `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID` on **MyConspect/dp-app** must match **myconspect-host**, not the old team/project.
2. Vercel → **myconspect** → **Settings → Git** — repository **`MyConspect/dp-app`**, branch **`main`**.
3. Re-run the **`deploy`** workflow job or push an empty commit after fixing secrets.

**Reliable path today:** the **`deploy`** job on `main` (needs all three `VERCEL_*` secrets). It uses **`vercel deploy --prebuilt --prod --archive=tgz`** (required on Hobby).

**If deploy logs show `api-upload-free`:** stop retrying `vercel deploy --prebuilt --prod` without `--archive=tgz`; wait until the 24h window resets, then redeploy with `--archive=tgz` or re-run the **`deploy`** job on `main`.
