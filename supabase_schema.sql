-- ============================================================
--  AWS Learning Logger — Supabase Schema
--  Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. Study logs table
CREATE TABLE IF NOT EXISTS study_logs (
  id          BIGSERIAL PRIMARY KEY,
  log_date    DATE        NOT NULL,
  section     TEXT        NOT NULL,
  minutes     INTEGER     NOT NULL CHECK (minutes > 0),
  study_type  TEXT        NOT NULL,
  topics      TEXT        NOT NULL,
  lab_notes   TEXT,
  doubts      TEXT,
  logged_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Completed sections table
CREATE TABLE IF NOT EXISTS completed_sections (
  id           BIGSERIAL PRIMARY KEY,
  section_code TEXT        NOT NULL UNIQUE,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE study_logs          ENABLE ROW LEVEL SECURITY;
ALTER TABLE completed_sections  ENABLE ROW LEVEL SECURITY;

-- 4. Public read/write policies (fine for a personal tracker)
--    If you want it private, replace with auth.uid() checks.
CREATE POLICY "Allow all on study_logs"
  ON study_logs FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all on completed_sections"
  ON completed_sections FOR ALL USING (true) WITH CHECK (true);

-- 5. Helpful indexes
CREATE INDEX IF NOT EXISTS idx_study_logs_date    ON study_logs (log_date DESC);
CREATE INDEX IF NOT EXISTS idx_study_logs_logged  ON study_logs (logged_at DESC);
