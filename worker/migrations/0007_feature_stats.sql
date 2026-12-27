-- Opt-in feature stats (Captions Gen 1.1.22+): which built-in features and
-- settings opted-in installs use. Only keys/values from the fixed allow-list in
-- worker/feature-stats.mjs are stored: no preset names, font names, file names,
-- caption text or other free text. subject_hash is usageRevocationHash(id), a
-- salted SHA-256 of the opted-in usage ID; the raw ID is never stored here.
-- Rows expire 400 days after their day, like opt-in sessions. Pruning deletes
-- by date (date < today - 400 days, equal to expires_at <= now) through the
-- date indexes, so no extra expiry index costs writes.

-- One row per install per UTC day: deduplicates a day's summary and is the
-- denominator (distinct reporting installs) for every share.
CREATE TABLE feature_reports (
  subject_hash TEXT NOT NULL,
  date TEXT NOT NULL,
  host TEXT NOT NULL CHECK(host IN ('premiere','after-effects')),
  test INTEGER NOT NULL CHECK(test IN (0,1)),
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (subject_hash, date)
) WITHOUT ROWID;
CREATE INDEX feature_reports_date ON feature_reports(date, test, subject_hash);

-- One row per install, day and allowed key/value: how often it was used.
CREATE TABLE feature_counts (
  subject_hash TEXT NOT NULL,
  date TEXT NOT NULL,
  host TEXT NOT NULL CHECK(host IN ('premiere','after-effects')),
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  uses INTEGER NOT NULL CHECK(uses BETWEEN 1 AND 500),
  test INTEGER NOT NULL CHECK(test IN (0,1)),
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (subject_hash, date, key, value)
) WITHOUT ROWID;
-- Covering index for the 7/30-day distinct-install totals per key/value.
CREATE INDEX feature_counts_date ON feature_counts(date, test, key, value, subject_hash, uses);
