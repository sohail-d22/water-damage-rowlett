# Water Damage Restoration Rowlett — Static Site

A complete, static, call-only referral website for **waterdamagerestorationrowlett.com**.
No backend, database, PHP, Node, or build step required. Deploys directly to Cloudflare Pages.

- **Call CTA (used everywhere):** (972) 483-9020 → `tel:+19724839020`
- **Primary keyword:** water damage restoration Rowlett, TX
- **Model:** pay-per-call referral (connects callers with independent licensed providers)

---

## Folder structure

```
/
├── index.html                      # Homepage (primary authority page)
├── 404.html                        # Custom 404 (noindex)
├── robots.txt
├── sitemap.xml
├── _headers                        # Cloudflare cache headers for static assets
├── IMAGE-CREDITS.txt               # CC0 image license note
├── DEPLOY-README.md                # this file
├── css/styles.css
├── js/main.js                      # tiny (mobile menu toggle only)
├── images/                         # 15 original CC0 SVG graphics
│
├── emergency-water-removal/index.html
├── flood-storm-damage-cleanup/index.html
├── basement-flood-cleanup/index.html
├── burst-frozen-pipe-cleanup/index.html
├── sewage-backup-cleanup/index.html
├── water-damage-repair/index.html
├── appliance-leak-cleanup/index.html
├── structural-drying/index.html
├── mold-remediation/index.html
├── water-damage-mitigation/index.html
├── commercial-water-damage/index.html
├── crawl-space-water-removal/index.html
│
├── service-areas/index.html        # Service-areas hub (also lists all services)
├── garland-tx/index.html
├── sachse-tx/index.html
├── rockwall-tx/index.html
├── heath-tx/index.html
├── wylie-tx/index.html
│
├── about/index.html
└── contact/index.html              # call-only, no forms
```

Clean URLs work automatically because each page is `folder/index.html`
(e.g. `/emergency-water-removal/`).

---

## Deploy to Cloudflare Pages

### Option A — Direct upload (fastest)
1. Log in to the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name the project (e.g. `wdr-rowlett`).
3. Drag the **contents** of this folder (not the parent folder) into the uploader — `index.html` must be at the root.
4. Click **Deploy**. You'll get a `*.pages.dev` preview URL immediately.

### Option B — Git (recommended for ongoing edits)
1. Push these files to a GitHub/GitLab repo (root = this folder).
2. Cloudflare Pages → **Create** → **Connect to Git** → pick the repo.
3. Build settings: **Framework preset = None**, **Build command = (leave empty)**,
   **Build output directory = `/`** (or the subfolder if you nested it).
4. **Save and Deploy.**

### Connect the domain
1. In the Pages project → **Custom domains** → **Set up a custom domain**.
2. Add `waterdamagerestorationrowlett.com` and `www.waterdamagerestorationrowlett.com`.
3. If the domain is on Cloudflare DNS, records are added automatically. Otherwise point
   DNS as Cloudflare instructs (CNAME to the `pages.dev` target).
4. HTTPS is automatic. Set a redirect so one hostname is canonical (recommend apex →
   or www →; the canonical tags in the HTML use the **apex** `https://waterdamagerestorationrowlett.com/`,
   so redirect `www` → apex for consistency). You can do this with a Bulk Redirect or a
   `_redirects` file containing: `https://www.waterdamagerestorationrowlett.com/* https://waterdamagerestorationrowlett.com/:splat 301`

---

## Post-launch SEO checklist

- [ ] Verify the live site at the apex domain over HTTPS.
- [ ] Confirm `https://waterdamagerestorationrowlett.com/sitemap.xml` loads.
- [ ] Add the property in **Google Search Console** and submit the sitemap.
- [ ] Add in **Bing Webmaster Tools** and submit the sitemap.
- [ ] Test **tel:** links on a real phone (every CTA + sticky mobile bar).
- [ ] Run **PageSpeed Insights** / Lighthouse (mobile) — expect strong CWV.
- [ ] Validate structured data at validator.schema.org and Google Rich Results Test.
- [ ] Spot-check that `www` → apex redirect works.
- [ ] Replace the phone number ONLY by find-and-replacing `+19724839020` and
      `(972) 483-9020` if it ever changes (keep both forms in sync).

## Trust / compliance notes (built in)
- Referral relationship disclosed in the footer of **every** page and on About/Contact.
- No forms, no email capture, no chat, no callback, no pricing, no cost estimates.
- No fabricated reviews, credentials, licenses, addresses, ratings, or hours.
- JSON-LD uses `Organization` / `WebSite` / `Service` / `FAQPage` / `AboutPage` /
  `ContactPage` / `BreadcrumbList` — **not** `LocalBusiness` with a fake address or
  aggregate rating. If you add a *verified* provider's real credentials, attribute them
  to that provider explicitly (see IMAGE-CREDITS.txt and the About page wording).
