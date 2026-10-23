# Haniis Creations Platform (`haniis-creations-platform`)

> **Crafting Celebrations. Empowering Lives.**  
> The comprehensive digital celebration and event management platform, designer boutique, and staff operations hub for **Haniis Creations Pvt. Ltd.**, Hyderabad.

---

## 1. Overview

This repository hosts the rebuilt digital platform for Haniis Creations, combining:
- **Premium Public Showcase:** Cinematic, editorial customer experience covering weddings, milestone birthdays, corporate galas, baby showers, engagements, stage decor, live entertainment, and photography.
- **Dedicated Studios:** Haniis Designer Studio (bespoke bridal couture) and Haniis Beauty & Makeup Studio (certified makeup artists and stylists).
- **Celebration Designer (`/plan`):** 6-step interactive event customization wizard powered by a deterministic 5-factor recommendation scoring engine with Andhra Pradesh and Telangana coverage.
- **Staff Operations & CRM Portal (`/dashboard`, `/leads`, `/quotations`, `/events`):** End-to-end pipeline triage, automated quotation generator, and event logistics coordination.
- **Haniis Foundation (`/foundation`):** Gated vocational empowerment portal with a distinct botanical aesthetic.

---

## 2. Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server Components, SSG, Route Handlers)
- **Language:** TypeScript 5.8+ (Strict type safety)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with approved brand tokens (Champagne Beige, Soft Burgundy, Pearl Ivory, Espresso)
- **Animation & UI:** Framer Motion 12, Lucide Icons, Radix UI Slot
- **Validation:** Zod 3.25+ (`EnquirySchema`, `LoginSchema`, `Step1Schema`–`Step4Schema`)
- **Backend / Database:** [Supabase SSR](https://supabase.com/) with PostgreSQL and Row Level Security
- **Package Manager:** pnpm 12

---

## 3. Quick Start

### Prerequisites
- Node.js `20.x` or `22.x`
- pnpm `12.x`

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/Vijaysamba01/haniis-creations-platform.git
cd haniis-creations-platform

# Install dependencies
pnpm install

# Configure environment variables
cp .env.example .env.local

# Start the development server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the customer website and [http://localhost:3000/login](http://localhost:3000/login) for the staff portal.

---

## 4. Quality Verification Commands

```bash
# Run unit test suite (35 tests verifying schemas, company config, and 5-factor scoring engine)
pnpm test

# Run strict TypeScript compiler verification
pnpm typecheck

# Run production build (compiles and prerenders all 48 routes)
pnpm build
```

---

## 5. Documentation

- [Requirements & Capabilities Inventory](docs/requirements-inventory.md)
- [System Architecture Specification](docs/architecture.md)
- [Implementation & Quality Gates Status](docs/implementation-status.md)
- [Vercel Deployment Runbook](docs/deployment.md)

---

## 6. License & Data Protection
Proprietary and confidential. All rights reserved by **Haniis Creations Pvt. Ltd.**  
Production database records, client details, and secrets are strictly protected under non-destructive governance policies.
