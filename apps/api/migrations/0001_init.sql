-- Initial schema. Apply with `npm run db:migrate:local` / `npm run db:migrate:remote`.

-- Everyone who has signed in (with Firebase / Google). Rows are created on first sign-in.
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firebase_uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  last_login_at TEXT
);

CREATE TABLE locations (
  id TEXT PRIMARY KEY,
  -- Display order on the home page (CSV row order on import; new locations go last).
  position INTEGER NOT NULL,
  name TEXT NOT NULL,
  town TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT '',
  ideal_season TEXT NOT NULL,
  visited INTEGER NOT NULL DEFAULT 0,
  -- JSON: [{"date":"2024-07-15","notes":"..."}]
  visits TEXT NOT NULL DEFAULT '[]',
  description TEXT NOT NULL DEFAULT '',
  -- JSON: ["https://...", "/uploads/<key>"]
  images TEXT NOT NULL DEFAULT '[]',
  -- Who last changed this location (name or email of the signed-in user) and when (ISO timestamp).
  updated_by TEXT,
  updated_at TEXT
);

CREATE INDEX locations_position ON locations (position);
