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
| `NEXT_PUBLIC_SUPABASE_URL` | Production & Preview | Supabase project URL (e.g. `https://jvcunreyfobcxdctbxyh.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production & Preview | Public client anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Production & Preview (Server-Only) | Privileged secret key for server-side enquiry and quotation ingestion |
| `NEXT_PUBLIC_SITE_URL` | Production | `https://www.haniiscreations.com` |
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
