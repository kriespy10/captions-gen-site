-- Captions Gen Pro license keys (Paddle subscriptions, imported Lemon Squeezy keys).
-- A key is never stored in plain text: key_hash is an HMAC of the key with the
-- LICENSE_SECRET Worker secret, key_sealed is the key encrypted with that secret
-- (AES-GCM) so a lost key can be e-mailed again to the buyer.
CREATE TABLE licenses (
  key_hash TEXT PRIMARY KEY,
  key_sealed TEXT NOT NULL,
  key_hint TEXT NOT NULL,
  source TEXT NOT NULL,
  subscription_id TEXT UNIQUE,
  customer_id TEXT,
  email TEXT,
  status TEXT NOT NULL,
  max_seats INTEGER NOT NULL DEFAULT 3,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  event_at TEXT
);
CREATE INDEX licenses_email ON licenses(email);

-- One row per computer that uses a key. machine_hash is an HMAC of the panel's
-- own (already hashed) computer id; nothing readable about the computer is kept.
CREATE TABLE license_seats (
  key_hash TEXT NOT NULL,
  machine_hash TEXT NOT NULL,
  first_seen TEXT NOT NULL,
  last_seen TEXT NOT NULL,
  PRIMARY KEY (key_hash, machine_hash)
);

-- Paddle retries webhooks; each event id is handled once.
CREATE TABLE paddle_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  received_at TEXT NOT NULL
);
