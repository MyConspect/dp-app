#!/usr/bin/env bash
# Create MyConspect Host Vercel CLI OIDC policy for GitHub Actions (MyConspect/dp-app).
# Requires: vercel login with a team member account (Account Access Token), scope MyConspect Host.
#
# Dashboard (no CLI): https://vercel.com/myconspect-host/~/settings/build-and-deployment?addOidcPolicy=vercel-cli
# Match: GitHub → MyConspect → MyConspect/dp-app, audience https://github.com/MyConspect, workflow CI (optional).
set -euo pipefail

TEAM_SCOPE="${VERCEL_TEAM_SCOPE:-myconspect-host}"
GITHUB_OWNER="${GITHUB_OWNER:-MyConspect}"
REPO="${GITHUB_REPOSITORY:-MyConspect/dp-app}"
PROJECT="${VERCEL_PROJECT_SLUG:-devprimer}"

echo "Creating Vercel CLI OIDC policy on team ${TEAM_SCOPE} for ${REPO} …" >&2
vercel switch "$TEAM_SCOPE" >/dev/null 2>&1 || true

vercel oidc-policies create --scope "$TEAM_SCOPE" --name "github-${REPO##*/}-deploy" \
  --issuer https://token.actions.githubusercontent.com \
  --claim "aud=https://github.com/${GITHUB_OWNER}" \
  --claim "repository=${REPO}" \
  --command deploy \
  --command "env pull (production)" \
  --project "$PROJECT"

echo "Done. Set GitHub variable VERCEL_OIDC_POLICY_ID if multiple policies match (vercel oidc-policies list --app vercel-cli)." >&2