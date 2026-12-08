CREATE TABLE IF NOT EXISTS clicks (
  id INTEGER PRIMARY KEY,
  at TEXT NOT NULL DEFAULT (datetime('now')),
  event TEXT NOT NULL,
  page TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS clicks_at ON clicks (at);
