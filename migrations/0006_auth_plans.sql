-- Auth (Google OAuth + Magic Link) & Free/Pro Plans

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  google_id TEXT UNIQUE,
  plan TEXT NOT NULL DEFAULT 'free',
  ai_uses_month INTEGER NOT NULL DEFAULT 0,
  ai_reset_month TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS magic_tokens (
  token_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

ALTER TABLE spaces ADD COLUMN user_id TEXT DEFAULT '';
ALTER TABLE guides ADD COLUMN user_id TEXT DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_spaces_user ON spaces(user_id);
CREATE INDEX IF NOT EXISTS idx_guides_user ON guides(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
