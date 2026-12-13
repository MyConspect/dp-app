#!/usr/bin/env bash
# Sync local Vercel CLI token + MyConspect Host IDs to GitHub Actions secrets.
# Requires: gh auth login, valid ~/.vercel auth.json (vercel login).
set -euo pipefail

REPO="${GITHUB_REPOSITORY:-MyConspect/dp-app}"
ORG_ID="team_Ia5xRRpqRlz8CSpumoyU8AGO"
PROJECT_ID="prj_Z8dVkHjDkoZc89KIOoc4E2Gq78Lw"
AUTH_JSON="${VERCEL_AUTH_JSON:-$HOME/Library/Application Support/com.vercel.cli/auth.json}"

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI (gh) and run: gh auth login" >&2
  exit 1
fi

if [ ! -f "$AUTH_JSON" ]; then
  echo "No Vercel auth at: $AUTH_JSON — run: vercel login" >&2
  exit 1
fi

TOKEN="$(
  python3 - "$AUTH_JSON" <<'PY'
import json, sys
data = json.load(open(sys.argv[1]))
token = data.get("token")
if not token and isinstance(data.get("credentials"), list) and data["credentials"]:
    token = data["credentials"][0].get("token")
if not token:
    raise SystemExit("no token in auth.json")
print(token)
PY
)"

code="$(
  curl -sS -o /dev/null -w "%{http_code}" \
    -H "Authorization: Bearer ${TOKEN}" \
    "https://api.vercel.com/v2/user"
)"
if [ "$code" != "200" ]; then
  echo "Vercel token rejected (HTTP ${code}). Create a classic token: https://vercel.com/account/tokens" >&2
  exit 1
fi

gh secret set VERCEL_TOKEN --repo "$REPO" --body "$TOKEN"
gh secret set VERCEL_ORG_ID --repo "$REPO" --body "$ORG_ID"
gh secret set VERCEL_PROJECT_ID --repo "$REPO" --body "$PROJECT_ID"
echo "Updated VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID on ${REPO}."