#!/usr/bin/env bash
# Set non-secret Vercel IDs for GitHub Actions (vars preferred by OIDC deploy).
set -euo pipefail

REPO="${GITHUB_REPOSITORY:-MyConspect/dp-app}"
ORG_ID="${VERCEL_ORG_ID:-team_Ia5xRRpqRlz8CSpumoyU8AGO}"
PROJECT_ID="${VERCEL_PROJECT_ID:-prj_Z8dVkHjDkoZc89KIOoc4E2Gq78Lw}"

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI (gh) and run: gh auth login" >&2
  exit 1
fi

gh variable set VERCEL_ORG_ID --repo "$REPO" --body "$ORG_ID"
gh variable set VERCEL_PROJECT_ID --repo "$REPO" --body "$PROJECT_ID"
echo "Set VERCEL_ORG_ID and VERCEL_PROJECT_ID variables on ${REPO}."