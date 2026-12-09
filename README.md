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
| **Payment Processing** | Razorpay (live) + Hyperswitch (gateway) with webhook reconciliation |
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
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │  Razorpay    │ │  Hyperswitch │ │  Gmail SMTP  │             │
│  │  (Payments)  │ │  (Gateway)   │ │  (Emails)    │             │
│  └──────────────┘ └──────────────┘ └──────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20
- pnpm ≥ 9 (or npm/yarn)
- Supabase project
- Cloudflare account (for deployment)
- Razorpay/Hyperswitch accounts (for payments)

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
| `HYPERSWITCH_API_KEY` | Hyperswitch API key | `hs_...` |
| `HYPERSWITCH_PUBLISHABLE_KEY` | Hyperswitch publishable key | `hs_pub_...` |
| `HYPERSWITCH_WEBHOOK_SECRET` | Webhook signature secret | `whsec_...` |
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
| `HYPERSWITCH_BASE_URL` | `https://sandbox.hyperswitch.io` or production |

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

## 🔐 Security

- **PII Encryption**: AES-256-GCM for sensitive registration data
- **QR Tickets**: HMAC-SHA256 signed payloads, validated server-side
- **Rate Limiting**: Per-IP limits on API routes
- **Auth**: Supabase Auth with Row Level Security (RLS)
- **Secrets**: Never committed — use Cloudflare Workers secrets / GitHub Secrets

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