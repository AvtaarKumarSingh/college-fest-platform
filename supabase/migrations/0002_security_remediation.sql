-- Security remediation migration: payment binding, idempotency, email tracking, pending TTL

ALTER TABLE payments ADD COLUMN IF NOT EXISTS provider_order_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_provider_order ON payments(provider_order_id);

ALTER TABLE payments ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMPTZ;

ALTER TABLE tickets ADD COLUMN IF NOT EXISTS email_sent_at TIMESTAMPTZ;

ALTER TABLE registrations ADD COLUMN IF NOT EXISTS pending_expires_at TIMESTAMPTZ;
