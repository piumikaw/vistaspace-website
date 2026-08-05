import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing. Run: npx vercel env pull .env.local");
  process.exit(1);
}

const sql = neon(url);

await sql`
  CREATE TABLE IF NOT EXISTS waitlist_emails (
    id BIGSERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    source TEXT NOT NULL DEFAULT 'website',
    CONSTRAINT waitlist_emails_email_unique UNIQUE (email)
  )
`;

await sql`
  CREATE INDEX IF NOT EXISTS waitlist_emails_created_at_idx
  ON waitlist_emails (created_at DESC)
`;

console.log("waitlist_emails table is ready.");
