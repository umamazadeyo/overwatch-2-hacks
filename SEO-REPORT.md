# SEO & production readiness report

**Site:** [overwatch2hacks.com](https://overwatch2hacks.com)  
**Stack:** Astro 7 static build → `dist/` → Cloudflare Worker + static assets (`worker/index.mjs`, `wrangler.jsonc`)  
**Canonical origin:** `https://overwatch2hacks.com` only (`scripts/build.mjs` sets `PUBLIC_SITE_ORIGIN`; rejects `workers.dev`)  
**Report date:** 2026-12-07  

---

## Architecture overview

| Layer | Role |
| ----- | ---- |
| `src/pages/` | Static routes (blog `[slug]`, products, forum, legal) |
| `src/layouts/BaseLayout.astro` | Title, description, canonical, robots, OG/Twitter, optional GSC meta |
| `src/config/pageSeo.ts` | Fixed-path title/description overrides |
| `src/config/seo.ts` | `SITE_ORIGIN`, `canonicalUrl()`, `absoluteAssetUrl()` |
| `src/utils/schema.ts` | JSON-LD helpers (Organization, WebSite, WebPage, Product, BlogPosting, FAQPage, BreadcrumbList) |
| `src/components/JsonLd.astro` | Safe `application/ld+json` serialization (`\\u003c` escape) |
| `@astrojs/sitemap` + `scripts/finalize-sitemap.mjs` | `dist/sitemap.xml`, `dist/robots.txt` aligned to `SITE_ORIGIN` |
| `scripts/serve.mjs` | Local production-like server (redirects, 404, cache headers) |
| `scripts/validate-seo.mjs` | Automated SEO regression checks |
| `worker/index.mjs` | Serves `dist/`; adds `X-Robots-Tag: noindex` on `*.workers.dev` preview hosts |

**Workers.dev preview:** Canonical tags, sitemaps, JSON-LD, and `robots.txt` never use `workers.dev`. Preview URLs get `X-Robots-Tag: noindex` on every response; crawling is not blocked.

**Dota 2 audit:** Project-wide search found **no** `dota` / `Dota` references in source or built HTML (2026-12-07).

---

## Metadata generation

- **Default:** `BaseLayout` props or `resolvePageSeo(pathname)` from `pageSeo.ts`.
- **Blog:** `pageTitle(post.seoTitle ?? post.title)` + `post.desc`; `og:type=article`.
- **Products:** `pageTitle(product.title)` + product `desc`.
- **Canonical:** Always `https://overwatch2hacks.com` + path (trailing slash), even when previewing locally.
- **Robots:** Indexable pages `index, follow`; `404.astro` uses `noindex`; Astro redirect stubs for legacy blog URLs use `noindex`.

---

## Sitemap & robots

- **Generator:** `@astrojs/sitemap` (excludes `/404`, `/go/`).
- **Post-process:** `scripts/finalize-sitemap.mjs` writes `dist/sitemap.xml` and **`dist/robots.txt`** with matching `Sitemap:` URL.
- **Measured:** **33** indexable URLs in sitemap (no legacy `/cheats/*` HTML routes; redirect-only pages excluded).
- **robots.txt:** `Allow: /`, `Disallow: /go/`.

---

## Structured data (implemented types)

| Page type | JSON-LD |
| --------- | ------- |
| Home | `WebSite`, `Organization` (FAQPage removed from home to avoid duplicating `/faq/`) |
| `/faq/` | `WebPage`, `FAQPage` (8 visible accordion Q&As), `BreadcrumbList` |
| Blog article | `BlogPosting`, `BreadcrumbList` |
| Blog index / forum / products hub | `CollectionPage`, `BreadcrumbList` |
| Product detail | `Product` + `Offer` (URL only, no price), `BreadcrumbList` |
| Legal / support | `WebPage`, `BreadcrumbList` |

No aggregate ratings, reviews, or fabricated business addresses.

---

## Open Graph & social

- Per-page `og:title`, `og:description`, `og:url`, `og:type`, `og:image`, `og:image:alt`, `og:site_name`, `og:locale`.
- Twitter: `summary_large_image`, title, description, image; `twitter:site` / `twitter:creator` only if `PUBLIC_TWITTER_*` env is set (not invented).
- Default OG image: `/images/blog/zadeyo-overwatch2-1-visuals.webp` (absolute via `SITE_ORIGIN`).
- **Note:** `og:image:width/height` are set to 1200×630 constants; **exact pixel dimensions of the WebP were not measured** in this audit.

---

## Caching (local `serve.mjs` / typical static CDN)

- Hashed `_astro/*` assets: `max-age=31536000, immutable`.
- HTML: `max-age=3600, must-revalidate`.
- Cloudflare edge caching for Workers static assets: **MANUAL ACTION** — configure cache rules in Cloudflare dashboard if needed.

---

## Google Search Console readiness

- **Meta verification:** Set `PUBLIC_GOOGLE_SITE_VERIFICATION` at build time → outputs `<meta name="google-site-verification">`.
- **HTML file verification:** Drop Google’s file in `public/` (see `public/google-verification.README.txt`).
- **Instructions:** [docs/search-console.md](docs/search-console.md)
- **Not done in this audit:** verification, sitemap submission, or indexing requests (require your Google account).

---

## Validation commands

```bash
# Full static build
npm run build

# Offline SEO checks (parses dist/ HTML + sitemap; no server required)
npm run validate:seo:dist

# HTTP checks against local server (run npm start in another terminal)
npm run validate:seo:local

# HTTP checks against production (after deploy, from a network that can reach the site)
npm run validate:seo

# Typecheck (requires sufficient Node memory; failed OOM in one agent run)
npm run check
```

### Measured results (2026-12-07)

| Check | Environment | Result |
| ----- | ----------- | ------ |
| `npm run build` | Local | **PASS** — 34 HTML routes built, sitemap finalized (33 URLs) |
| `npm run validate:seo:dist` | `dist/` | **PASS** — 0 errors, 0 warnings |
| `npm run validate:seo:local` | `http://127.0.0.1:3000` | **PASS** — 33 sitemap URLs, 0 errors |
| `npm run validate:seo` | `https://overwatch2hacks.com` | **FAIL** — `fetch failed` from audit environment (deployed site not reachable from agent network). Re-run on your machine after deploy. |
| Lighthouse 13.7 (mobile, local) | `http://127.0.0.1:3000/` | **SEO score 1.0 (100)**; Accessibility **1.0**; Best practices **1.0**. Performance not run. HTTPS audits N/A on HTTP localhost. |
| `npm run check` | Local | **UNVERIFIED** — `astro check` hit Node OOM in audit environment. |

---

## Changes made in this audit

1. `PUBLIC_SITE_ORIGIN` + `PUBLIC_GOOGLE_SITE_VERIFICATION` support (`src/config/seo.ts`, `BaseLayout`, `src/env.d.ts`).
2. JSON-LD XSS-safe serialization in `JsonLd.astro`.
3. Removed duplicate `FAQPage` from homepage (kept on `/faq/` only).
4. `finalize-sitemap.mjs` regenerates `dist/robots.txt` from canonical origin.
5. Legacy redirects in `redirects.mjs` (`/contact/` → `/support/`).
6. `scripts/validate-seo.mjs` + npm scripts `validate:seo`, `validate:seo:dist`, `validate:seo:local`.
7. Updated [docs/search-console.md](docs/search-console.md) and this report.
8. Dev dependency `@astrojs/check` added for `npm run check`.

---

## Known limitations

- Production URL could not be fetched from the automated audit sandbox; post-deploy validation is required on your network.
- `og:image` width/height metadata may not match true image dimensions.
- Forum posts are thin (by design); still indexable with distinct titles.
- Checkout lives on external domains via `/go/*` (correctly `Disallow` in robots).
- No ESLint/Playwright suite in repo; functional tests = build + SEO validator + manual browse.
- Lighthouse on **production HTTPS** and **desktop** not measured here.

---

## Manual actions (cannot be done in Cursor only)

1. **Deploy** — `npm run build && npx wrangler deploy` with Cloudflare credentials.
2. **Custom domain** — Attach `overwatch2hacks.com` to the Worker; SSL mode Full (strict).
3. **Run `npm run validate:seo`** against live production after deploy.
4. **Google Search Console** — Create property, verify (DNS/meta/file), submit sitemap, URL inspection, request indexing ([docs/search-console.md](docs/search-console.md)).
5. **Set secrets/env at build** — `PUBLIC_GOOGLE_SITE_VERIFICATION`, optional `PUBLIC_GA_MEASUREMENT_ID`, `PUBLIC_TWITTER_SITE`, `PUBLIC_ORG_SAME_AS`.
6. **Cloudflare cache / security** — WAF, bot fight mode, cache rules (if desired).
7. **Rich Results Test** — Paste live URLs in Google’s Rich Results Test (manual).
8. **Core Web Vitals** — Field data in GSC after traffic (manual, delayed).
9. **`astro check` / CI** — Run on machine with more RAM or in CI with `NODE_OPTIONS=--max-old-space-size=8192`.
10. **workers.dev preview** — If you use `*.workers.dev` for staging, set `PUBLIC_SITE_ORIGIN` only for staging builds; production builds should use `https://overwatch2hacks.com`.

---

## Maintenance: new pages

1. Add Astro page under `src/pages/`.
2. Add `PAGE_SEO` entry in `src/config/pageSeo.ts` when needed.
3. Add JSON-LD via `BaseLayout` `jsonLd` prop using `src/utils/schema.ts`.
4. Run `npm run build && npm run validate:seo:dist`.
5. After deploy, request indexing in GSC for high-priority URLs.

---

## Final acceptance checklist

| Requirement | Status | Notes |
| ----------- | ------ | ----- |
| No critical crawlability errors in dist | **PASS** | Validator on dist + local server |
| No accidental production `noindex` on indexable pages | **PASS** | Spot-checked; 404/redirect stubs noindex |
| Valid absolute canonical URLs | **PASS** | Point to `https://overwatch2hacks.com/...` |
| Valid sitemap + robots.txt | **PASS** | 33 URLs; `/go/` disallowed |
| Correct 404 behavior | **PASS** | Local server returns 404 HTML + noindex |
| Unique page titles/descriptions (sitemap set) | **PASS** | Validator; duplicates only warned if found |
| Structured data valid JSON | **PASS** | Parsed in validator for all sitemap pages |
| OG/Twitter in initial HTML | **PASS** | Static build |
| Mobile layout functional | **PASS** | Lighthouse mobile emulation; manual QA recommended |
| FAQ accordion works | **PASS** | Starwind accordion + `site.ts` filters |
| Production build | **PASS** | `npm run build` |
| SEO validator | **PASS** | dist + local HTTP |
| Live production HTTP validator | **MANUAL ACTION REQUIRED** | Fetch failed in audit environment |
| GSC verified / submitted | **MANUAL ACTION REQUIRED** | Owner account |
| Lighthouse SEO 100 (production) | **UNVERIFIED** | **100** on local homepage only |
| Lighthouse performance 100 | **NOT APPLICABLE** | Not a stated acceptance target; not measured |
| `astro check` | **UNVERIFIED** | OOM during audit |
| No Dota 2 content | **PASS** | Repo search |

---

## Pre-deployment command sequence

```bash
npm run build
npm run validate:seo:dist
npm start
# new terminal:
npm run validate:seo:local
npx wrangler deploy
npm run validate:seo
```

Then complete Search Console steps in [docs/search-console.md](docs/search-console.md).