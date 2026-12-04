-- Deskspace schema — Loft Co-Work booking
-- Run this once against an empty database, then run seed.sql.

DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS members;
DROP TABLE IF EXISTS resources;
DROP TABLE IF EXISTS admin_users;

CREATE TABLE resources (
  id       SERIAL PRIMARY KEY,
  name     TEXT    NOT NULL,
  kind     TEXT    NOT NULL,              -- 'desk' or 'room'
  capacity INTEGER NOT NULL DEFAULT 1,
  location TEXT
);

CREATE TABLE members (
  id    SERIAL PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE bookings (
  id          SERIAL PRIMARY KEY,
  resource_id INTEGER     NOT NULL REFERENCES resources(id),
  member_id   INTEGER     NOT NULL REFERENCES members(id),
  starts_at   TIMESTAMPTZ NOT NULL,
  ends_at     TIMESTAMPTZ NOT NULL,
  status      TEXT        NOT NULL DEFAULT 'confirmed',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE admin_users (
  id       SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
);
