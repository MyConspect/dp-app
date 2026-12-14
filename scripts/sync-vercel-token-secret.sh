#!/usr/bin/env bash
# One-shot: store a classic Vercel token in GitHub Actions (MyConspect/dp-app).
# Create the token at https://vercel.com/account/tokens (not OAuth-only CLI login).
#
# Usage:
#   VERCEL_CLASSIC_TOKEN='…' ./scripts/sync-vercel-token-secret.sh
set -euo pipefail

if [ -z "${VERCEL_CLASSIC_TOKEN:-}" ]; then
  echo "Set VERCEL_CLASSIC_TOKEN to a classic token from https://vercel.com/account/tokens" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VERCEL_CLASSIC_TOKEN="$VERCEL_CLASSIC_TOKEN" "$SCRIPT_DIR/check-vercel-token.sh"

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI (gh) and authenticate (gh auth login)." >&2
  exit 1
fi

gh secret set VERCEL_TOKEN --repo MyConspect/dp-app --body "$VERCEL_CLASSIC_TOKEN"
echo "Updated VERCEL_TOKEN on MyConspect/dp-app."