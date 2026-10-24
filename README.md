# Haniis Celebration Platform (`haniis-celebration-platform`)

> **Every Celebration Has a Story.**  
> The comprehensive digital celebration and event management platform, package builder, and AI celebration planner for **Haniis Creations Pvt. Ltd.**, Hyderabad.

---

## 1. Project Overview

The **Haniis Celebration Platform** is an enterprise-grade digital event management application designed for modern celebrations across Andhra Pradesh and Telangana. It provides:

- **Cinematic Public Experience:** Full-bleed cinematic hero experience, warm ivory (`#FBF9F4`) and Jewel Noir Green (`#0B3028`) design system, accessible navigation header, and service catalogue.
- **Three Official Celebration Packages:**
  - **Essential Package (Starting at ₹75,000):** For small functions — basic planning, venue assistance, simple décor, standard catering, basic photography.
  - **Celebration Package (Starting at ₹1,50,000):** For birthdays, engagements, and family events — theme décor, customized catering, photography and videography, entertainment and games.
  - **Premium Complete Package (Starting at ₹3,50,000):** For weddings and large events — complete event management, premium venue & décor, bespoke outfits, bridal makeup & styling, celebrity artists, and on-site coordination.
  - **Custom Option ("Build My Own Package"):** Interactive, unbounded celebration planning.
- **Multi-Step Celebration Designer (`/plan-your-celebration` & `/plan`):** Interactive 6-step wizard with real-time state management, package pre-population, and full scope customizability.
- **Trained 5-Factor Planner Recommendation Model:** A deterministic scoring and ranking engine evaluating occasion affinity (30%), requested services (25%), budget ceiling (20%), style preference (15%), and location logistics (10%) with verified coverage in Telangana and Andhra Pradesh.
- **Proposal Request & CRM Pipeline:** Automated blueprint capture, immutable package and service snapshots, and resilient lead persistence.

---

## 2. Technology Stack

- **Framework:** Next.js 15 (App Router, Server Components, Route Handlers)
- **Language:** TypeScript 5.8+ (Strict type checking)
- **Styling:** Tailwind CSS v4 with bespoke Haniis design tokens:
  - Jewel Noir Green: `#0B3028`
  - Warm Ivory: `#F6F3EA` / `#FBF9F4`
  - Clean Ivory: `#FDFBF6`
  - Champagne Gold: `#C8A25D` / `#D8BF8D`
  - Dark Body Text: `#25382E`
- **Validation:** Zod (`EnquirySchema`, `BudgetSchema`, `Step1Schema`–`Step4Schema`)
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS)
- **Testing:** Node.js native test runner (`tsx --test`) and Playwright E2E testing

---

## 3. Application Routes

| Route | Description |
| :--- | :--- |
| `/` | Homepage featuring the full-screen cinematic hero, curated services, popular packages, and brand story. |
| `/packages` | Full packages showcase with 3 flyer packages, comparison matrix, pricing policy, and FAQs. |
| `/plan-your-celebration` | 6-step Celebration Designer wizard with package pre-population and model recommendation. |
| `/plan` | Canonical alias to Celebration Designer. |
| `/services` | Comprehensive 7-category service catalogue with detailed inclusions and booking links. |
| `/celebrations` | Celebrations directory covering weddings, birthdays, engagements, and corporate galas. |
| `/gallery` | Visual portfolio showcasing real celebrations and styling concepts. |
| `/about` | Company history, leadership, and operational commitment. |
| `/contact` | Contact information, office location at KPHB Colony, Hyderabad, and enquiry form. |
| `/api/planner/recommendations` | 5-factor recommendation model inference endpoint. |
| `/api/enquiries` | Proposal submission handler with honeypot protection, rate limiting, and Supabase integration. |

---

## 4. Quick Start & Setup Instructions

### Prerequisites
- Node.js `20.x` or `22.x`
- npm `10.x+` (or pnpm / yarn)

### 1. Clone the repository
```bash
git clone https://github.com/Vijaysamba01/haniis-celebration-platform.git
cd haniis-celebration-platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment configuration
Copy the example environment configuration:
```bash
cp .env.example .env.local
```

Populate `.env.local` with your credentials:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Public Contact Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_COMPANY_PHONE=+917799512357
NEXT_PUBLIC_COMPANY_PHONE_ALT=+917674045621
NEXT_PUBLIC_COMPANY_EMAIL=haniiscreationspvtltd@gmail.com
NEXT_PUBLIC_COMPANY_WHATSAPP=+917799512357
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 5. Database Setup & Migrations

The backend runs on Supabase PostgreSQL and Supabase Auth. For a new Supabase project:

1. Install the [Supabase CLI](https://supabase.com/docs/guides/cli) and sign in with `supabase login`.
2. Link this repository to the new project with `supabase link --project-ref <your-project-ref>`.
3. Apply the schema and seed catalog data with `supabase db push`.
4. Create the first staff account in **Supabase Dashboard → Authentication → Users**. Public self-registration is disabled. New accounts start as `content_manager`; promote the initial administrator in the SQL Editor:

   ```sql
   UPDATE public.profiles
   SET role = 'super_admin', is_active = true
   WHERE email = 'your-admin-email@example.com';
   ```

For local development, run `supabase start`, copy its API URL and anon key into `.env.local`, then run `supabase db reset` to apply all migrations and seed data. Do not put the service-role key in a `NEXT_PUBLIC_*` variable or expose it to browser code.

The migrations create the profiles, catalog, enquiries, quotations, event operations, payment, and audit tables; enable role-aware Row Level Security; and provide token-protected public quotation links. Enquiries are written only by the server API using the server-only service-role key.

---

## 6. Model Inference & Scoring Configuration

The recommendation engine is located in `src/features/recommendations/`:
- **Engine:** `engine.ts` and `scoring.ts`
- **Rule Baseline:** `v1.0.0-rules-baseline`
- **Weights:**
  - Occasion Fit: `0.30`
  - Requested Services Fit: `0.25`
  - Budget Ceilings Fit: `0.20`
  - Style Preference Fit: `0.15`
  - Location Logistics Fit: `0.10`
- **Geographic Scope:** Validated for Andhra Pradesh and Telangana. Requests outside coverage return informative advisory responses.

---

## 7. Quality Gates & Verification Commands

```bash
# Run unit and integration test suite (42 tests covering packages, engine parity, and schemas)
npm test

# Run strict TypeScript type checking (zero errors required)
npm run typecheck

# Run production build
npm run build
```

---

## 8. Deployment Instructions (Vercel)

1. Push your code to the `main` branch of `haniis-celebration-platform`.
2. Link the repository in the [Vercel Dashboard](https://vercel.com/).
3. Configure the environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_COMPANY_PHONE`
   - `NEXT_PUBLIC_COMPANY_EMAIL`
   - `NEXT_PUBLIC_COMPANY_WHATSAPP`
4. Trigger deployment. The framework preset is automatically detected as **Next.js**.

---

## 9. Security & Governance

- Never commit real secrets, private keys, or customer data to version control.
- All public contact submissions are sanitized with Zod schemas, protected with honeypot fields, and rate-limited.
- Database access uses server-only Supabase service-role keys restricted to API route handlers.

---

## 10. License

Proprietary and confidential. All rights reserved by **Haniis Creations Pvt. Ltd.**, Hyderabad.
