# Lean Commerce Core

A lean, full-stack commerce platform built with **100% fresh code** on the same stack as the reference project (Next.js 15 + React 19 + TypeScript + Tailwind v4 + Prisma/MySQL), but with a deliberately reduced feature set.

## Stack

- **Next.js 15** (App Router, Turbopack dev)
- **React 19** + **TypeScript 5.7** (strict)
- **Tailwind CSS v4** + a small custom design-token layer
- **Prisma 6** → **MySQL / MariaDB**
- **Zod** validation, **jose** (JWT-ready), **bcryptjs** (12 rounds), **lucide-react** icons

## Features (v1 scope)

- Email/password auth with DB-backed sessions (HttpOnly cookie) + role-based access (USER / ADMIN)
- Product catalog with pricing tiers
- Orders → invoices → client services lifecycle
- Wallet with top-up + ledger
- Support tickets + notifications
- Marketing site (home, services, pricing, about, contact, login, register)
- User dashboard (overview, orders, invoices, wallet, profile, support)
- Admin console (overview, orders, products, invoices, customers, tickets, settings)

Intentionally **excluded** for v1: SMM panel, full SEO suite, AI copilot, OTA updater, CRM/KYC/GDPR, multi-currency/FX, cash vault.

## Getting started

```bash
npm install            # runs prisma generate
cp .env.example .env   # set DATABASE_URL, SESSION_SECRET, ENCRYPTION_KEY (32-byte hex)
npm run db:push        # create tables
npm run db:seed        # demo admin + user + product
npm run dev            # http://localhost:3000
```

### Demo accounts (after seed)

| Role  | Email                   | Password     |
|-------|-------------------------|--------------|
| Admin | admin@leancommerce.test | Admin12345!  |
| User  | jordan@example.com      | User12345!   |

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:push` | Push Prisma schema |
| `npm run db:seed` | Seed demo data |

## Structure

```
src/
  app/
    (marketing)/   # public site
    (portal)/      # user dashboard (cookie-gated)
    (admin)/       # admin console (cookie-gated)
    api/           # route handlers
  components/
    marketing/     # Navbar, Footer
    shell/         # AppShell (shared workspace shell)
    ui/            # Button, Card, Badge, Input, Modal, DataTable, PageHeader
  data/            # static service catalog
  lib/             # constants, types, validators, formatters
  server/          # db, env, crypto, auth (session/password/rbac), data loaders
  middleware.ts    # coarse cookie gate
prisma/            # schema + seed
```

## Notes

- `ENCRYPTION_KEY` must be 32 bytes hex (64 chars) for the AES-256-GCM helper.
- Payments are a demo top-up flow; wire a live gateway in `src/app/api/wallet/route.ts` for production.
- All source is original and written from scratch for this project.