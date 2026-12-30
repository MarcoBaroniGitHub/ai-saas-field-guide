-- Illustrative PostgreSQL schema; not executed or wired to the demo.
-- Before production: add real auth, membership checks, RLS and isolation tests.
CREATE TABLE demo_records (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL,
  external_id text NOT NULL,
  label text NOT NULL,
  capture_date date,
  UNIQUE (organization_id, external_id)
);
