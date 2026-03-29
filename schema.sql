-- Run this once against your Neon database to set up the schema.
-- In Neon dashboard: SQL Editor → paste and run.
-- Or: psql $DATABASE_URL -f schema.sql

CREATE TABLE IF NOT EXISTS items (
  id               SERIAL PRIMARY KEY,
  name             TEXT        NOT NULL,
  category         TEXT        NOT NULL,
  rarity           TEXT        NOT NULL,
  base_price       NUMERIC     NOT NULL,
  race_affiliation TEXT[]      NOT NULL DEFAULT '{}',
  description      TEXT,
  weight           TEXT,
  book             TEXT,
  page             TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  submitted_by     TEXT        -- clerk user ID, for future community submissions
);

CREATE INDEX IF NOT EXISTS items_category_idx ON items (category);
CREATE INDEX IF NOT EXISTS items_rarity_idx   ON items (rarity);
