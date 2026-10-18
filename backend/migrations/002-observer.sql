CREATE TABLE IF NOT EXISTS gateway_pair_tokens (
 token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL, used_at timestamptz
);
CREATE TABLE IF NOT EXISTS gateway_devices (
 id uuid PRIMARY KEY, name text NOT NULL, model text NOT NULL,
 encrypted_key text NOT NULL, active boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(), last_seen_at timestamptz
);
CREATE TABLE IF NOT EXISTS gateway_observations (
 id uuid PRIMARY KEY, device_id uuid NOT NULL REFERENCES gateway_devices(id),
 body_hash text NOT NULL, amount_paise bigint, bank_reference text, source text,
 status text NOT NULL DEFAULT 'review-required', created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(device_id,body_hash)
);
CREATE INDEX IF NOT EXISTS gateway_reference_lookup ON gateway_observations(bank_reference) WHERE bank_reference IS NOT NULL;
