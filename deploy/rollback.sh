#!/usr/bin/env bash
# Roll an environment back to a previous git ref (commit SHA, tag, or branch).
# Usage: ./deploy/rollback.sh staging|production <git-ref>
set -euo pipefail

ENV="${1:?usage: rollback.sh staging|production <git-ref>}"
REF="${2:?usage: rollback.sh staging|production <git-ref>}"
cd "$(dirname "$0")/.."

echo ">> Checking out ${REF}"
git fetch --all --tags
git checkout --detach "$REF"

echo ">> Redeploying ${ENV} from ${REF}"
docker compose --env-file ".env.${ENV}" up -d --build

docker compose --env-file ".env.${ENV}" ps
