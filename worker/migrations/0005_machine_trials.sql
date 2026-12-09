-- One Pro trial per computer, ever. machine_hash is an HMAC of the panel's
-- (already hashed) computer id with LICENSE_SECRET; nothing readable is kept.
CREATE TABLE machine_trials (
  machine_hash TEXT PRIMARY KEY,
  started_at TEXT NOT NULL,
  ends_at TEXT NOT NULL
);
