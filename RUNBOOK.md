# Deskspace — Operations Runbook

How to build, deploy, verify, and roll back the Deskspace booking app.
Written during Week 47; keep it updated as decisions change.

## What this is

Booking app for Loft Co-Work: React (Vite) client, Express API, Postgres.
Inherited codebase — restored to production under Docker Compose on one
Ubuntu VM per team.

## Environments and ports

One VM hosts both environments as separate Compose projects
(`COMPOSE_PROJECT_NAME` in each env file keeps containers, networks, and
volumes isolated — a staging mistake cannot touch production data).

| | Staging (internal, VPN only) | Production (public) |
|---|---|---|
| URL | `http://<vm_ip>:8081` | `https://<team>.course.tamk.cloud` |
| Frontend (nginx) | host `8081` → container `80` | host `8080` → container `80` |
| Backend (API) | host `4000` → container `5000` | host `5000` → container `5000` |
| Database | compose-internal only, volume `pgdata` | compose-internal only, volume `pgdata` |

- Production backend **must** be on host port `5000` — the campus proxy
  forwards `/api` there. Do not change `API_HOST_PORT` in
  `.env.production`.
- The campus proxy (provided by course staff, not ours) forwards `/api` →
  VM `:5000` and `/` → the frontend container port. **Open question:**
  confirm which host port the proxy expects for the frontend and set
  `WEB_HOST_PORT` in `.env.production` accordingly (currently `8080`).
- Staging ports (`8081`, `4000`) were chosen to not collide with the
  production reservations (`5000` backend, proxy on `80`).
- The frontend nginx also proxies `/api` → `api:5000` inside the compose
  network. On production the campus proxy intercepts `/api` before it
  reaches nginx, so this only matters on staging/local, where the app is
  reached directly by IP:port.

## Repo layout

- `client/` — React + Vite frontend, built to static files, served by nginx
  (`client/nginx.conf` has the SPA fallback so `/admin` survives refresh)
- `server/` — Express + TypeScript API, `PORT` env var (container: `5000`)
- `db/` — `schema.sql` + `seed.sql`, auto-loaded by the Postgres container
  on first start (empty volume only)
- `compose.yaml` — the whole stack: `db`, `api`, `web`
- `.env.staging` / `.env.production` — per-environment ports, project name,
  DB credentials
- `deploy/` — `deploy.sh`, `rollback.sh`
- `.github/workflows/` — `ci.yml` (PR/push checks), `deploy.yml` (auto
  staging + gated production)

## Configuration (env vars)

Server reads `PGHOST PGPORT PGUSER PGPASSWORD PGDATABASE PORT` — all set by
compose; defaults in code match local dev. Client calls the API at the
relative path `/api/...`; Vite dev server proxies `/api` →
`localhost:3001`, so `npm run dev` still works.

## Branching strategy

**GitHub flow, trunk-based.** `main` is the only long-lived branch and is
always deployable. Work happens on short-lived `feature/*` branches →
pull request → CI must be green → merge. Chosen because the team is two
people and the pipeline auto-deploys `main` to staging: small, frequent
merges keep the staging environment honest and make promotion to
production a single decision rather than a batch.

Enforced by: CI runs on every PR; merge to `main` requires green checks
(configure branch protection on `main` in GitHub settings — required
status checks: `server`, `client`, `compose`).

## CI/CD

- `ci.yml` — on every PR and push to `main`: server lint/test/build +
  Docker image build, client lint/build + Docker image build, compose
  config validation.
- `deploy.yml` — runs on a **self-hosted runner on the VM** (the VM has a
  private IP `172.16.5.80` that GitHub-hosted runners cannot reach):
  - push to `main` → **staging deploys automatically** (`docker compose up`
    runs locally on the VM).
  - **production deploys only via manual `workflow_dispatch`**, gated by
    the GitHub `production` environment — add required reviewers in
    GitHub → Settings → Environments → `production`. Staging must be
    green before anyone opens that gate.

### One-time VM setup

```bash
ssh student@172.16.5.80

# Docker + compose plugin
sudo apt update
sudo apt install -y docker.io docker-compose-v2
sudo usermod -aG docker student   # re-login afterwards

# Self-hosted GitHub Actions runner:
# repo → Settings → Actions → Runners → New self-hosted runner → Linux x64,
# then on the VM:
mkdir -p ~/actions-runner && cd ~/actions-runner
# download + extract the runner, then:
./config.sh --url https://github.com/<org>/<repo> --token <token>
sudo ./svc.sh install student && sudo ./svc.sh start
```

The runner checks out the repo and runs `docker compose` itself — no SSH
keys or app-dir secrets needed. `deploy/deploy.sh` remains for manual
deploys over SSH.

### One-time GitHub setup

- Settings → Environments: create `staging` and `production`; on
  `production` add **Required reviewers** (the promotion gate).
- Settings → Branches: protect `main` — require a pull request and the
  status checks `server`, `client`, `compose`.

## How to deploy

Automatic: merge to `main` → staging redeploys itself.

Manual (on the VM, or via the Actions UI):

```bash
cd <repo>
./deploy/deploy.sh staging       # pull latest main, rebuild, restart
./deploy/deploy.sh production    # same, for production — only after
                                 # staging is verified green
```

Production via CI: Actions → deploy → Run workflow. Approve the
`production` environment gate when prompted.

## How to verify a deploy

```bash
# on the VM
docker compose --env-file .env.staging ps
docker compose --env-file .env.production ps

# staging (over VPN)
curl http://<vm_ip>:4000/api/resources
open http://<vm_ip>:8081

# production
curl https://<team>.course.tamk.cloud/api/resources
```

Admin login: `/admin`, user `admin` / `admin123` (seed data).

## How to roll back

Production data is never touched by code rollbacks — only the app
containers are redeployed.

```bash
./deploy/rollback.sh production <git-ref>   # SHA, tag, or branch
```

This checks out the ref (detached HEAD) and rebuilds. To return to latest:
`./deploy/rollback.sh production main`, or just `git checkout main &&
./deploy/deploy.sh production`.

## Decisions log

- Port `3001` hardcoded in inherited `server.ts` → `PORT` env var;
  containers listen on `5000` internally, host mapping per env.
- Client hardcoded `http://localhost:3001/api` → relative `/api`; nginx in
  the web container proxies `/api` for staging/direct access; campus proxy
  handles it in production.
- Postgres credentials hardcoded → `PG*` env vars; DB not exposed on any
  host port.
- Schema drops all tables — safe only because init scripts run once on an
  empty volume; never re-run manually against live data.
- Staging ports `8081`/`4000` chosen freely (no proxy); production backend
  pinned to `5000` by the campus proxy contract.
- Production frontend host port `8080` is a placeholder pending
  confirmation of the port the campus proxy forwards `/` to.
- Found and fixed while testing: `parseNewBooking(null)` crashed on
  destructuring — now returns a 400 instead of a 500.
- Verified end-to-end locally with Docker Compose: both environments up
  side by side, isolated volumes, API + SPA fallback + `/api` proxy all
  returning 200.
