# Ignitia 2027 — PSIT Kanpur Fest Management Platform

> **Maintained by:** Team Braynix ([braynix.in](https://braynix.in)) · Lead Developer: **Pranjal Yadav** ([github.com/pranjal2410719](https://github.com/pranjal2410719))

A full-stack Next.js (App Router) + Supabase + Razorpay + Cloudflare Workers platform for **Ignitia 2027** at **PSIT Kanpur (Bhauti Pratappur, Kanpur)**.

## Live Demo & Links

- **Live Website:** [https://ignitia.yapranjal31.workers.dev](https://ignitia.yapranjal31.workers.dev)
- **Events & ₹1 Test Checkout:** [https://ignitia.yapranjal31.workers.dev/events](https://ignitia.yapranjal31.workers.dev/events)
- **Ticket Recovery (PDF):** [https://ignitia.yapranjal31.workers.dev/tickets/recover](https://ignitia.yapranjal31.workers.dev/tickets/recover)
- **Staff Portal (`/admin` & `/scanner`):** [https://ignitia.yapranjal31.workers.dev/staff/login](https://ignitia.yapranjal31.workers.dev/staff/login)
- **Repository:** [https://github.com/pranjal2410719/college-fest-platform](https://github.com/pranjal2410719/college-fest-platform)

### Preview

| Hero & Carnival Theme | Flagship Events |
| :---: | :---: |
| ![Ignitia 2027 Hero](public/images/hero-scene.webp) | ![Flagship Events](public/images/events/euphony-pro-night.jpg) |

---

## Architecture & Tech Stack

| Layer | Technology |
|---|---|
| Frontend & Routing | Next.js 16 (App Router) + TypeScript + Tailwind CSS + Framer Motion |
| Backend | Next.js Route Handlers (Modular Monolith) |
| Database & Auth | Supabase PostgreSQL (RLS) + Supabase Auth |
| Payments | Razorpay Standard Web Checkout + HMAC-SHA256 Webhooks |
| Digital Tickets | In-memory PDF generation + SHA-256 QR token hashes + Gmail SMTP |
| Deployment | Cloudflare Workers (`@opennextjs/cloudflare` + `wrangler`) |
| Local Dev | Docker + Docker Compose / `npm run dev` |

---

## Applications & Roles

1. **Public Website (`/`, `/events`, `/events/[slug]`, `/about`, `/team`, `/sponsors`, `/faqs`, `/contact`, `/tickets/recover`)**
   - No login required. Browse events by club, register individually or as a team, pay via Razorpay, and download/recover PDF tickets.
2. **Admin Dashboard (`/admin`)**
   - Restricted to `super_admin` and `coordinator` via `/staff/login`.
   - View stats, create/publish events, view Coordinators & Volunteers, and revoke tickets (`super_admin`).
3. **Volunteer Scanner (`/scanner`)**
   - Restricted to `volunteer`, `coordinator`, and `super_admin`.
   - Online-first QR ticket verification (`valid`, `already-used`, `invalid`, `revoked`, `unpaid`, `wrong-event`).

---

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Or with Docker:
```bash
docker compose up --build
```

---

## Environment Variables

See `.env.example` for all required variables:
- **Supabase:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- **Security:** `PII_ENCRYPTION_KEY` (32-byte hex), `QR_HMAC_SECRET`
- **Razorpay:** `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_WEBHOOK_SECRET`
- **Email (Gmail SMTP):** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- **App URL:** `NEXT_PUBLIC_APP_URL`

---

## Database Setup

Run `supabase/migrations/0001_initial_schema.sql` in your Supabase SQL Editor.

---

## Cloudflare Workers Deployment

```bash
npx opennextjs-cloudflare build
npx wrangler deploy
```

Set all production secrets via `npx wrangler secret put <KEY>` or the Cloudflare Dashboard.

---

© 2026–2027 Ignitia · PSIT Kanpur · Team Braynix
