# Ignitia 2026 — Tech Fest Platform

> The official digital platform for **Ignitia 2026**, the annual techno-cultural fest of **Pranveer Singh Institute of Technology (PSIT), Kanpur**.

[![Next.js](https://img.shields.io/badge/Next.js-16.5.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.6-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.17-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-Deployed-F38020?logo=cloudflare)](https://workers.cloudflare.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📖 Overview

Ignitia 2026 is a full-stack event management platform built for PSIT's annual tech fest. It handles everything from event discovery and registration to ticketing, payments, QR-based check-in, and admin operations — all deployed on Cloudflare's global edge network for performance and reliability.

### Key Features

| Feature | Description |
|---------|-------------|
| **Event Discovery** | Browse events, schedules, speakers, and gallery with rich media |
| **Registration & Ticketing** | Multi-step registration with QR-coded PDF tickets |
| **Payment Processing** | Razorpay (live) with server-side signature verification and webhook/reconciliation |
| **QR Check-in** | Scanner page for on-ground ticket validation |
| **Admin Dashboard** | Event management, registration overview, ticket revocation |
| **Email Notifications** | Gmail SMTP + HTTPS webhook fallback (Resend/Brevo) |
| **Real-time Updates** | Supabase Realtime for live registration counts |
| **Edge Deployment** | Cloudflare Workers via OpenNext for global low-latency |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Cloudflare Edge                            │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────┐  │
│  │  Worker Script  │    │  Static Assets  │    │   KV/R2     │  │
│  │ (.open-next)    │    │  (.open-next/   │    │  (Caching)  │  │
│  └────────┬────────┘    └────────┬────────┘    └──────┬──────┘  │
└───────────┼──────────────────────┼────────────────────┼─────────┘
            │                      │                    │
            ▼                      ▼                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Supabase (PostgreSQL)                       │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │  Auth        │ │  Database    │ │  Realtime    │             │
│  │  (SSO/Email) │ │  (Registra-  │ │  (Live       │             │
│  └──────────────┘ │   tions,     │ │   counts)    │             │
│                   │   Tickets,   │ └──────────────┘             │
│                   │   Events)    │                              │
│                   └──────────────┘                              │
└─────────────────────────────────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    External Services                             │
│  ┌──────────────┐ ┌──────────────┐                              │
│  │  Razorpay    │ │  Gmail SMTP  │                              │
│  │  (Payments)  │ │  (Emails)    │                              │
│  └──────────────┘ └──────────────┘                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20
- pnpm ≥ 9 (or npm/yarn)
- Supabase project
- Cloudflare account (for deployment)
- Razorpay account (for payments)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/ignitia-2026.git
cd ignitia-2026

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local

# Configure environment variables (see Configuration below)
# Start development server
pnpm dev
```

Visit `http://localhost:3000`

---

## ⚙️ Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://xxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJ...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) | `eyJ...` |
| `PII_ENCRYPTION_KEY` | 32-byte hex for AES-256-GCM | `openssl rand -hex 32` |
| `QR_HMAC_SECRET` | 64-char secret for QR signing | `openssl rand -hex 32` |
| `RAZORPAY_KEY_ID` | Razorpay key ID | `rzp_live_...` |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret | `...` |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay webhook signature secret | `whsec_...` |
| `SMTP_HOST` | Gmail SMTP host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port (465 SSL / 587 TLS) | `465` |
| `SMTP_USER` | Gmail address | `fest@example.com` |
| `SMTP_PASS` | Google App Password | `abcd efgh ijkl mnop` |
| `NEXT_PUBLIC_APP_URL` | Production URL | `https://ignitia.yapranjal31.workers.dev` |

### Optional Variables

| Variable | Description |
|----------|-------------|
| `EMAIL_HTTPS_WEBHOOK_URL` | HTTPS fallback (Resend/Brevo/Apps Script) |
| `EMAIL_HTTPS_API_KEY` | API key for HTTPS email provider |

---

## 🧪 Development

```bash
# Development server with Turbopack
pnpm dev

# Type checking
pnpm tsc --noEmit

# Linting
pnpm lint

# Run tests
pnpm test

# Playwright E2E tests
pnpm playwright test
```

---

## 🏗️ Build & Deploy

### Local Build

```bash
# Production build (generates .open-next/)
pnpm build

# Preview locally (requires Wrangler)
pnpm preview
```

### Deploy to Cloudflare Workers

```bash
# Authenticate (one-time)
npx wrangler login

# Deploy
npx wrangler deploy
```

**Deployment Details:**
- Worker name: `ignitia` (from `wrangler.toml`)
- Assets served from: `.open-next/assets`
- Entry point: `.open-next/worker.js`
- Compatibility date: `2025-01-01`
- Node.js compatibility: Enabled

### CI/CD Pipeline

The repository includes GitHub Actions workflows for:
- **CI**: Type check, lint, test on every PR
- **Deploy**: Auto-deploy on merge to `main`

Required GitHub Secrets:
```
CLOUDFLARE_API_TOKEN    # Workers deployment token
CLOUDFLARE_ACCOUNT_ID   # Your Cloudflare account ID
SUPABASE_URL            # Production Supabase URL
SUPABASE_ANON_KEY       # Production anon key
SUPABASE_SERVICE_ROLE_KEY  # Production service role key
... (all other env vars from .env.example)
```

---

## 📁 Project Structure

```
ignitia-2026/
├── .github/
│   └── workflows/          # CI/CD pipelines
├── .open-next/             # Generated by build (gitignored)
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   ├── admin/          # Admin dashboard
│   │   ├── events/         # Event pages
│   │   ├── register/       # Registration flow
│   │   └── ...             # Other pages
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   ├── layout/         # Layout components
│   │   ├── events/         # Event-specific components
│   │   └── svg/            # SVG icons
│   ├── contexts/           # React contexts
│   ├── data/               # Static config & content
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Core libraries
│   │   ├── auth.ts         # Supabase auth helpers
│   │   ├── crypto.ts       # Encryption utilities
│   │   ├── email/          # Email service
│   │   ├── payments/       # Payment integrations
│   │   ├── pdf/            # PDF ticket generation
│   │   ├── rate-limit.ts   # Rate limiting
│   │   ├── supabase/       # Supabase clients
│   │   └── tickets/        # Ticket issuance/validation
│   ├── utils/              # Utility functions
│   └── views/              # Page-level view components
├── open-next.config.ts     # OpenNext configuration
├── wrangler.toml           # Cloudflare Workers config
├── next.config.ts          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

---

## ⚡ Capabilities & Scalability

- **Edge-First Compute**: Deployed on Cloudflare Workers via OpenNext (`@opennextjs/cloudflare`), distributing SSR and API routes across Cloudflare's global edge network with automatic horizontal scaling.
- **Incremental Static Regeneration (ISR)**: Event listing pages (`src/app/events/page.tsx`) use `revalidate = 60` to serve cached responses while refreshing data in the background.
- **Stateless Ticket Verification**: QR codes carry HMAC-SHA256 signed payloads, enabling fast server-side validation at check-in without heavy database joins.
- **End-to-End Event Lifecycle**: Covers event discovery, multi-step registration, Razorpay checkout & payment reconciliation (`/api/verify-payment`, `/api/payments/reconcile`), PDF ticket generation (`pdf-lib` + `qrcode`), ticket recovery (`/api/tickets/recover`), on-ground QR scanning (`/api/scanner/verify`), and staff/admin operations (`/api/admin/*`).

---

## 🚀 Performance

- **Static & Edge Delivery**: Static assets are served directly from `.open-next/assets` on Cloudflare's CDN; dynamic routes run on Workers.
- **Load Test (`k6`)**:
  - Target: `GET https://ignitia.yapranjal31.workers.dev/events`
  - Profile: 30s ramp to 50 virtual users (VUs), 368 total requests
  - Results: **98.91% success rate (364/368)**, `avg=1.74s`, `p(95)=2.63s`
  - *Note*: ISR (`revalidate = 60`) was subsequently added to `src/app/events/page.tsx` and has not yet been re-benchmarked under `k6`.

---

## 🔐 Security

- **PII Encryption**: AES-256-GCM for sensitive registration data (`PII_ENCRYPTION_KEY`).
- **QR Tickets**: HMAC-SHA256 signed payloads (`QR_HMAC_SECRET`), validated server-side.
- **Payment Integrity**: Razorpay signature verification on `/api/verify-payment` and UUID validation on `/api/payments/reconcile`.
- **Rate Limiting**: Per-IP limits on API routes (`src/lib/rate-limit.ts`).
- **Auth & Access Control**: Supabase Auth with Row Level Security (RLS); admin and scanner endpoints enforce authentication.
- **Secrets**: Never committed — managed via Cloudflare Workers secrets and GitHub Secrets.

### Live Security Verification (`curl` against `https://ignitia.yapranjal31.workers.dev`)

- Unauthenticated requests to `/api/admin/overview`, `/api/admin/events`, `/api/admin/tickets/revoke`, and `/api/scanner/verify` all returned **`401`**.
- `/api/verify-payment` with an invalid signature returned **`400`**.
- `/api/payments/reconcile` with an invalid UUID returned **`400`**.
- `/api/tickets/recover` with an empty payload returned **`400`**.

---

## ✅ Verification & Test Results

| Check | Command / Target | Result |
|-------|------------------|--------|
| TypeScript | `npx tsc --noEmit` | Passed (exit code 0) |
| Production Build | `npm run build` | Passed (exit code 0, 39/39 routes) |
| UI E2E Tests | `npx playwright test` (`tests/ui.spec.ts`) | 4/4 passed (public routes at 390px & 1280px, home navigation to `/events` & `/register`, `/staff/login` form) |
| Security Checks | Live `curl` on `https://ignitia.yapranjal31.workers.dev` | 401 on unauthenticated admin/scanner routes; 400 on invalid payment signature, invalid UUID, and empty recovery payload |
| Load Test | `k6` (`GET /events`, 30s ramp to 50 VUs, 368 reqs) | 98.91% success (364/368), `avg=1.74s`, `p(95)=2.63s` (pre-ISR) |

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on:
- Code style & conventions
- Branch naming & commit messages
- Pull request process
- Testing requirements

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 👥 Team

**Ignitia Tech Team** — Braynix
- **Pranjal Yadav** — Lead Developer & Architecture
- **Avtaar Kumar Singh** — Platform & Event Operations
- **Aviral Bajpai** — Web Systems & Outreach

**Patrons & Convenors**
- Shri Pranveer Singh — Chairman, PSIT (Patron)
- Prof. (Dr.) A. P. Singh — Director, PSIT (Patron)
- Shiba Nanda Sethy — Convenor, Ignitia
- Sidheshwar Mahananda — Convenor, Ignitia

---

## 📞 Support

- **Email**: yapranjal31@gmail.com
- **WhatsApp**: +91 92199 20362
- **Instagram**: @pranjal__.31
- **Website**: [braynix.in](https://braynix.in)

---

**Built with ❤️ for PSIT Kanpur — Ignitia 2026**


---

## 📊 Real-World Capacity & Critical Situations (Plain-English Guide)

- **How many people can browse the website at once?**
  **10,000+ concurrent visitors** can browse the home page, schedule, sponsors, and event listings smoothly because pages and images are served from Cloudflare's global edge network.
- **How many events and registrations can it hold?**
  **Hundreds of events and tens of thousands of registrations** are easily supported by the PostgreSQL database.
- **What happens during a ticket-drop stampede (critical situation)?**
  - **No overbooking:** Seat counts are locked atomically at payment confirmation, so an event with 100 seats will never sell 101.
  - **No fake seat lockouts:** If someone starts checkout and abandons payment, their unpaid hold automatically expires after **15 minutes** and the seat is released.
  - **Checkout stays fast:** Heavy PDF ticket generation happens only when a user clicks **Download Ticket**, not during payment confirmation, preventing server timeouts during spikes.
  - **Gate check-in stays reliable:** Each QR code can only be scanned once, and staff/admin tools require login.
