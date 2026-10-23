# Haniis Creations Platform — System Architecture

## 1. Architectural Philosophy
The Haniis Creations platform is engineered following clean architecture principles and the Ponytail principle (simplest solution that correctly solves the business requirements without superfluous abstractions).

Rather than split the customer application and staff CRM into fragile disparate monorepos that suffer from package resolution failures, the platform uses a unified, type-safe Next.js 15 App Router architecture.

---

## 2. Directory Layout & Module Responsibilities

```text
haniis-creations-platform/
├── docs/                      # Architectural specs, requirements, deployment guidelines
├── public/                    # Approved static brand assets (official logo, showcase photography, videos)
│   ├── images/
│   │   ├── celebrations/     # 13 celebration category imagery
│   │   ├── services/         # 7 service category imagery
│   │   ├── showcase/         # Authentic portfolio showcase imagery
│   │   └── foundation/       # Haniis Foundation photography
│   └── videos/
│       └── haniis-story.mp4  # Authentic brand story video
├── src/
│   ├── app/                  # Next.js App Router (pages, dynamic routes, API endpoints)
│   │   ├── (admin)/          # Protected staff CRM & operations routes (/dashboard, /leads, /quotations, /events, /activity)
│   │   ├── api/              # Validated REST API endpoints (public & staff)
│   │   ├── celebrations/     # Dynamic celebration detail routes
│   │   ├── services/         # Dynamic service category routes
│   │   ├── plan/             # Interactive 6-step Celebration Designer
│   │   ├── quote/[id]/       # Dynamic customer quotation view
│   │   └── layout.tsx        # Global HTML shell, metadata, and fonts
│   ├── components/           # Reusable presentational components
│   │   ├── forms/            # Form controls and validation UI
│   │   ├── gallery/          # Lightbox and portfolio filter components
│   │   ├── layout/           # Header, Footer, AdminShell, WhatsAppFab
│   │   ├── sections/         # Homepage and storytelling section blocks
│   │   └── ui/               # Design token primitives (Button, Card, Badge, Input, etc.)
│   ├── features/             # Zero-framework domain engines
│   │   ├── designer/         # Blueprint generator, budget handler, package builder
│   │   ├── recommendations/  # Deterministic 5-factor scoring engine (Python/TS parity)
│   │   └── quotations/       # Quotation pricing calculations and numbering
│   ├── lib/                  # Shared utilities and configurations
│   │   ├── audit/            # Administrative activity audit logging
│   │   ├── auth/             # Role-based access control (RBAC) helpers
│   │   ├── config/           # Centralized verified company configuration
│   │   ├── core/             # Zod validation schemas, domain types, enums, formatters
│   │   ├── supabase/         # Safe browser/server Supabase SSR clients with URL guards
│   │   └── utils.ts          # Classname merge and styling utilities
│   └── styles/
│       └── globals.css       # Tailwind CSS v4 design tokens and color palette
├── tests/                    # Automated unit, schema, and parity test suites
├── next.config.ts            # Image optimization and package import configuration
├── package.json              # Unified dependencies and scripts
└── tsconfig.json             # Path alias mapping (@/*, @haniis/core, @haniis/config, @haniis/services)
```

---

## 3. Core Business Systems

### 3.1 5-Factor Recommendation Engine
- **Algorithm Weights:**
  - Occasion Fit: `0.30`
  - Requested Service Fit: `0.25`
  - Budget Ceiling Fit: `0.20`
  - Style Preference Fit: `0.15`
  - Location Logistics Fit: `0.10`
- **Geographic Coverage:** Strictly verifies Andhra Pradesh and Telangana service boundaries with canonical city resolution.
- **Explainability:** Each recommended service generates plain-English justification tags (e.g. "Direct match for your requested service", "Fits comfortably within your indicated budget").

### 3.2 Lead & Quotation Workflow
```mermaid
flowchart LR
    A["Customer on /plan or /contact"] -->|Zod Validated| B["POST /api/enquiries"]
    B -->|Generates Ref| C["HAN-YYYYMMDD-XXXX"]
    C -->|Inserted via Service Role| D["public.enquiries"]
    D -->|Real-Time Triage| E["/admin/leads"]
    E -->|Staff Creates Proposal| F["/admin/quotations/new"]
    F -->|Generates QUO Number| G["public.quotations"]
    G -->|Customer Review| H["/quote/[id]"]
    H -->|Acceptance Action| I["WhatsApp Confirmation"]
```

---

## 4. Production Data & Supabase Protection
- **Supabase SSR Client:** Initialized via `@supabase/ssr` using cookie management.
- **URL Safeguard (`isValidSupabaseUrl`):** All client and middleware calls validate protocol and filter placeholders to prevent `TypeError: Invalid URL` runtime crashes during preview deployments.
- **Row Level Security (RLS):** Production tables enforce strict RLS. Privileged writes and audit logging are handled strictly on the server via `createAdminClient()`.
