#!/usr/bin/env bash
# Preflight: does a token answer GET /v2/user with 200?
# Usage:
#   VERCEL_CLASSIC_TOKEN='…' ./scripts/check-vercel-token.sh
#   ./scripts/check-vercel-token.sh   # uses ~/.vercel auth.json if present
set -euo pipefail

ORG_ID="${VERCEL_ORG_ID:-team_Ia5xRRpqRlz8CSpumoyU8AGO}"

resolve_token() {
  if [ -n "${VERCEL_CLASSIC_TOKEN:-}" ]; then
    printf '%s' "$VERCEL_CLASSIC_TOKEN"
    return
  fi
  local auth_json="${VERCEL_AUTH_JSON:-$HOME/Library/Application Support/com.vercel.cli/auth.json}"
  if [ ! -f "$auth_json" ]; then
    echo "No VERCEL_CLASSIC_TOKEN and no auth at: $auth_json" >&2
    exit 1
  fi
  python3 - "$auth_json" <<'PY'
import json, sys
data = json.load(open(sys.argv[1]))
token = data.get("token")
if not token and isinstance(data.get("credentials"), list) and data["credentials"]:
    token = data["credentials"][0].get("token")
if not token:
    raise SystemExit("no token in auth.json — create a classic token: https://vercel.com/account/tokens")
print(token)
PY
}

probe() {
  local url="$1"
  local token="$2"
  curl -sS -o /tmp/vercel-check-user.json -w "%{http_code}" \
    -H "Authorization: Bearer ${token}" \
    "$url"
}

TOKEN="$(resolve_token)"
code="$(probe "https://api.vercel.com/v2/user" "$TOKEN")"
if [ "$code" = "200" ]; then
  echo "OK: token accepted (HTTP 200) for GET /v2/user"
  exit 0
fi

echo "FAIL: GET /v2/user returned HTTP ${code}" >&2
if [ -f /tmp/vercel-check-user.json ]; then
  python3 - <<'PY' >&2 || cat /tmp/vercel-check-user.json >&2
import json
try:
    print(json.dumps(json.load(open("/tmp/vercel-check-user.json")), indent=2))
except json.JSONDecodeError:
    pass
PY
fi

code_team="$(probe "https://api.vercel.com/v2/user?teamId=${ORG_ID}" "$TOKEN")"
if [ "$code_team" = "200" ]; then
  echo "Note: token works with teamId=${ORG_ID} but not without; CI verify may need teamId." >&2
fi

echo >&2
echo "This is not fixed by vercel login — OAuth/CLI session tokens are not Account Access Tokens." >&2
echo "Create a new token at https://vercel.com/account/tokens (Account → Tokens), scoped to MyConspect Host." >&2
echo "Then: VERCEL_CLASSIC_TOKEN='…' ./scripts/check-vercel-token.sh && ./scripts/sync-vercel-token-secret.sh" >&2
echo "For CI, prefer OIDC: see README → Vercel OIDC (no rotating VERCEL_TOKEN secret)." >&2
exit 1