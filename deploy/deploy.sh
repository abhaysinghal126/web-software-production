#!/usr/bin/env bash
# Deploy one environment on the VM.
# Usage: ./deploy/deploy.sh staging|production
set -euo pipefail

ENV="${1:?usage: deploy.sh staging|production}"
cd "$(dirname "$0")/.."

echo ">> Pulling latest code"
git pull --ff-only

echo ">> Building and starting ${ENV}"
docker compose --env-file ".env.${ENV}" up -d --build

echo ">> Status"
docker compose --env-file ".env.${ENV}" ps
