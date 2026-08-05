CREATE TABLE IF NOT EXISTS waitlist_emails (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  source TEXT NOT NULL DEFAULT 'website',
  CONSTRAINT waitlist_emails_email_unique UNIQUE (email)
);

CREATE INDEX IF NOT EXISTS waitlist_emails_created_at_idx
  ON waitlist_emails (created_at DESC);
