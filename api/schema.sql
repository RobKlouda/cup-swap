CREATE TABLE IF NOT EXISTS scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  player_name TEXT NOT NULL,
  time_remaining INTEGER NOT NULL,
  checks_used INTEGER NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'easy',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_scores_ranking ON scores(difficulty, checks_used ASC, time_remaining DESC);
