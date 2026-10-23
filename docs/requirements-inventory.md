# Haniis Creations Platform — Requirements & Capabilities Inventory

## 1. Executive Summary
This document records the complete verified capabilities, business rules, routes, brand specifications, data dependencies, and integration contracts for the Haniis Creations digital platform.

---

## 2. Brand Identity & Preserved Business Data

### 2.1 Company Identity
- **Trade Name:** Haniis Creations Pvt. Ltd.
- **Legal Entity:** Haniis Creations Pvt. Ltd.
- **Tagline:** "Crafting Celebrations. Empowering Lives."
- **Primary Phone:** `+91 77995 12357` (Verified Indian Mobile Number)
- **Secondary Phone:** `+91 76740 45621`
- **Primary Email:** `haniiscreationspvtltd@gmail.com`
- **WhatsApp Booking Channel:** `+91 77995 12357`
- **Physical Studio Address:** Plot No 12, Near Forum Sujana Mall, KPHB Colony, Kukatpally, Hyderabad, Telangana 500072

### 2.2 Brand Palette
- **Champagne Beige:** `#E9D1A7` (Primary warm neutral)
- **Soft Burgundy:** `#713744` (Hero brand signature)
- **Rose Burgundy:** `#A65F70` (Accent gradient)
- **Pearl Ivory:** `#F6EBDD` (Surface foundation)
- **Espresso:** `#2B1B1D` (High-contrast typography)
- **Restrained Champagne Accent:** `#C6A66B` (Badges and CTAs)
- **Foundation Botanical Forest-Green:** `#2D5A43` / `#E8EDE5` (Gated Haniis Foundation identity)

---

## 3. Route & Feature Matrix

### 3.1 Customer Experience
1. **`/` (Homepage):**
   - High-impact hero with semi-circular celebration navigator
   - Integrated authentic video player (`/videos/haniis-story.mp4`)
   - "More Than Celebrations, A Meaningful Journey" brand storytelling
   - Celebration Categories & Service Highlights
   - Haniis Designer Studio (Boutique) & Beauty Studio preview
   - Curated celebration packages
   - High-definition authentic portfolio showcase
   - Verified client experiences & FAQ
   - Sticky WhatsApp consultation FAB
2. **`/about`:** Company narrative, core philosophies, dual direct phone contacts, studio address with map directions.
3. **`/celebrations` & `/celebrations/[slug]`:** Prerendered pages for weddings, birthdays, engagements, corporate events, baby showers, housewarmings, anniversaries, and cultural festivities.
4. **`/services` & `/services/[category]`:** Detailed breakdowns of Event Management, Stage Decoration, Entertainment, Designer Studio, Makeup & Beauty, and Photography.
5. **`/boutique`:** Haniis Designer Studio bridal couture, custom zardozi embroidery, and bespoke tailoring consultation flow.
6. **`/beauty-makeup`:** Haniis Beauty & Makeup Studio services, certified bridal makeup artist portfolio, and appointment booking.
7. **`/gallery`:** Interactive editorial showcase with category filters (Weddings, Birthdays, Corporate, Boutique, Photography, Entertainment) and full-screen keyboard-accessible lightbox.
8. **`/packages`:** Transparent celebration packages, budget bands, inclusions, and custom quotation requests.
9. **`/plan` (Celebration Designer):**
   - Step 1: Occasion Selection
   - Step 2: Date, Location & Guest Count (AP & Telangana coverage)
   - Step 3: Budget Type & Constraints
   - Step 4: Service Selection (without unwanted auto-selection)
   - Step 5: Style, Season & Dietary/Venue Preferences
   - Step 6: 5-Factor Scoring Recommendation Engine & Instant Blueprint Generation
   - Proposal Request submission to `/api/enquiries` with human-readable ID (`HAN-YYYYMMDD-XXXX`)
10. **`/quote/[id]`:** Interactive quotation review, printable layout, and one-click WhatsApp proposal acceptance.
11. **`/contact`:** Validated contact and consultation form, Google Maps navigation, phone and email actions.
12. **`/foundation`:** Gated charitable vocational training experience with dedicated forest-green visual identity, controlled by `NEXT_PUBLIC_ENABLE_FOUNDATION`.

### 3.2 Staff CRM & Operations Portal
1. **`/admin/login` (or `/login`):** Role-aware sign in with passwordless or email credentials and open-redirect sanitization.
2. **`/admin/dashboard` (or `/dashboard`):** Real-time CRM lead counters, follow-up alerts, upcoming celebration schedule, and pipeline metrics.
3. **`/admin/leads` (or `/leads`):** Searchable, filterable lead table with stage progression (new, contacted, requirement_confirmed, quote_preparing, quote_sent, negotiation, advance_paid, confirmed, event_completed, closed).
4. **`/admin/leads/[id]` (or `/leads/[id]`):** Lead detail dossier, customer communication timeline, budget tracking, and quotation generation.
5. **`/admin/quotations` (or `/quotations`):** Proposal management index, status tracking, advance and balance collection status.
6. **`/admin/quotations/new` (or `/quotations/new`):** Line-item proposal builder with automatic subtotal, discount, tax, advance, and validity calculations.
7. **`/admin/quotations/[id]` (or `/quotations/[id]`):** Detailed quotation view with sharing and print capabilities.
8. **`/admin/events` & `/admin/events/[id]` (or `/events`):** Celebration run-sheet, event manager assignment, and logistics coordination.
9. **`/admin/activity` (or `/activity`):** Immutable administrative audit trail.

---

## 4. API Contracts & Security Controls
1. **`POST /api/enquiries`:**
   - Server-side validation via `EnquirySchema`
   - Payload capped at 64KB
   - In-memory sliding-window IP rate limiter (10 req / 15 min)
   - Honeypot anti-spam trap (`website_hp`)
   - Human-readable ID generator
   - Service-role Supabase insertion with graceful mock fallback during preview
2. **`POST /api/planner/recommendations`:**
   - Evaluates occasion, services, budget, style, and geographic coverage (AP & Telangana)
   - Executes deterministic 5-factor scoring engine
   - Returns composite fit scores, explainable justifications, and budget summaries
3. **`GET /api/admin/leads/[id]` & `PATCH`:** Staff-authenticated lead update and stage progression.
4. **`POST /api/admin/quotations`:** Staff-authenticated quotation creation with automated numbering (`QUO-YYYYMM-XXXX`).
5. **`GET /api/admin/events/[id]` & `PATCH`:** Staff-authenticated event coordination and status update.
