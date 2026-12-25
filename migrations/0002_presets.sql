CREATE TABLE IF NOT EXISTS cb_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  attendance INTEGER NOT NULL,
  campuses INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_cb_presets_owner_time ON cb_presets(owner_user_id, created_at DESC);
