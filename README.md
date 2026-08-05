# VistaSpace Website

Marketing site for **VistaSpace** — an AI-powered interior design app.

Built with Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development (Turbopack)
- `npm run build` — production build
- `npm start` — serve production build
- `npm run lint` — ESLint

## Waitlist (Neon Postgres)

Emails from “Get early access” are stored in a `waitlist_emails` table via `/api/waitlist`.

1. Accept Neon terms (one-time): https://vercel.com/vistaspace/~/integrations/accept-terms/neon?source=cli
2. Provision the database:
   ```bash
   npx vercel integration add neon --name vistaspace-waitlist --plan free_v3 -m region=iad1 -m auth=false
   ```
3. Pull env vars locally:
   ```bash
   npx vercel env pull .env.local
   ```
4. Create the table:
   ```bash
   npm run db:init
   ```

## Deploy

This project is set up for [Vercel](https://vercel.com). Connect the GitHub repo and deploy with the default Next.js settings.
