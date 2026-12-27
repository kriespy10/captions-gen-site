-- Anonymous daily user count (Captions Gen 1.1.22+). One aggregate row per UTC
-- day: the engine's once-a-day update check (header x-captions-check: daily)
-- adds 1. No IP address, user agent, cookie, usage ID or any other identifier
-- is stored or derivable. expires_at is unix seconds like measurement_daily
-- (date + 400 days) so the same retention rule and prune comparison apply.
-- WITHOUT ROWID: the date key is the table itself, so a count is 1 row written.
CREATE TABLE daily_users (
  date TEXT PRIMARY KEY,
  checks INTEGER NOT NULL DEFAULT 0 CHECK(checks >= 0),
  expires_at INTEGER NOT NULL
) WITHOUT ROWID;
