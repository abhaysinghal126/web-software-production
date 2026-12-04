# Deskspace

Booking app for **Loft Co-Work**. Members book desks and meeting rooms; the
office manager can see everything.

- `client/` — React (Vite) + TypeScript, client-side routing (`/` and `/admin`)
- `server/` — Express + TypeScript API
- `db/` — Postgres schema and seed data

## Running it locally

You need Node 20+ and a local Postgres.

### 1. Database

The server connects as user `deskspace` / password `deskspace_dev` on
`localhost:5432`, database `deskspace`. Create that, then load the schema and
seed data:

```bash
psql -c "CREATE USER deskspace WITH PASSWORD 'deskspace_dev';"
psql -c "CREATE DATABASE deskspace OWNER deskspace;"
psql -U deskspace -d deskspace -f db/schema.sql
psql -U deskspace -d deskspace -f db/seed.sql
```

### 2. Server

```bash
cd server
npm install
npm run dev
```

API runs on http://localhost:3001

### 3. Client

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (http://localhost:5173).

## Admin

The office-manager area is its own page at `/admin` (or the **Office manager**
link in the header). Login: `admin` / `admin123`.

## Deployment

See [RUNBOOK.md](RUNBOOK.md) — Docker Compose stack, environments, CI/CD,
and rollback procedure.

## TODO

- !! when we put nginx in front, remember to turn on the SPA routing redirect —
  otherwise refreshing on `/admin` 404s. ran out of time, you'll figure it out 😅
  — the last dev
