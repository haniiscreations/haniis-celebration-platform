# Haniis Creations Platform — Vercel Deployment & Production Runbook

## 1. Vercel Project Setup (New Project: `haniis-creations-platform`)

Deploy as a new, separate Vercel project connected to the GitHub repository:  
`https://github.com/Vijaysamba01/haniis-creations-platform`

### 1.1 Project Settings
- **Project Name:** `haniis-creations-platform`
- **Framework Preset:** `Next.js`
- **Root Directory:** `./` (Repository root)
- **Build Command:** `next build` (or `pnpm build`)
- **Output Directory:** `.next`
- **Install Command:** `pnpm install`
- **Node.js Version:** `20.x` or `22.x`

### 1.2 Environment Variables Configuration
Configure the following environment variables in the Vercel Dashboard under **Project Settings > Environment Variables**:

| Variable Name | Environments | Value / Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Production & Preview | Supabase project URL for this deployment |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production & Preview | Public client anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Production & Preview (Server-Only) | Secret server-side key for enquiry ingestion and audit logging; never use a `NEXT_PUBLIC_` prefix |
| `NEXT_PUBLIC_SITE_URL` | Production | `https://www.bookthecelebrations.com` |
| `NEXT_PUBLIC_COMPANY_PHONE` | Production | `+91 77995 12357` |
| `NEXT_PUBLIC_COMPANY_WHATSAPP` | Production | `+91 77995 12357` |
| `NEXT_PUBLIC_COMPANY_EMAIL` | Production | `haniiscreationspvtltd@gmail.com` |
| `NEXT_PUBLIC_ENABLE_FOUNDATION` | Production | `false` (Set to `true` when Foundation program is officially opened) |

---

## 2. Cloudflare & DNS Configuration

1. **DNS Records:**
   - `CNAME www -> cname.vercel-dns.com` (Proxied)
   - `A @ -> 76.76.21.21` (Proxied)
2. **SSL/TLS Encryption Mode:** **Full (Strict)**
3. **Cache Bypass:** Ensure requests with cookie pattern `sb-*` (Supabase Auth) bypass edge caching to prevent authentication session staleness.

---

## 3. Production Launch Verification Checklist
- [ ] Connect Vercel to `Vijaysamba01/haniis-creations-platform` (branch: `main`).
- [ ] Verify preview build finishes with status `Ready` (0 errors).
- [ ] Verify test enquiry submits and yields reference ID `HAN-YYYYMMDD-XXXX`.
- [ ] Verify staff login functions at `/login`.
- [ ] Transition custom domains (`haniiscreations.com`, `www.haniiscreations.com`) upon final sign-off.

Before deployment, create a new Supabase project and apply the repository migrations with `supabase link --project-ref <your-project-ref>` followed by `supabase db push`. Create the initial staff user in Supabase Auth, then promote that account to `super_admin` using the SQL in the README setup section. Configure the Supabase Auth Site URL and allowed redirect URLs for production and preview origins.
