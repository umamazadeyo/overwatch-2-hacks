# Google Search Console (overwatch2hacks.com)

Production canonical origin: `https://overwatch2hacks.com` (`PUBLIC_SITE_ORIGIN`, set by `scripts/build.mjs`).

## Cloudflare Workers preview (`*.workers.dev`)

We deploy static assets through Cloudflare Workers. **Do not** set `PUBLIC_SITE_ORIGIN` to a `workers.dev` URL.

- Canonical tags, sitemaps, `robots.txt`, Open Graph, and JSON-LD always use `https://overwatch2hacks.com`.
- `worker/index.mjs` adds `X-Robots-Tag: noindex` on every response when the request hostname is `*.workers.dev`, so preview URLs should not be indexed. Preview remains fully usable for QA.
- `robots.txt` still allows crawling; the response header carries the noindex signal.

## 1. Create the URL-prefix property

1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add property**.
3. Choose **URL prefix** and enter: `https://overwatch2hacks.com/`
4. Do not use a `workers.dev` URL as the primary property if the custom domain is live.

## 2. Verify ownership

Supported methods:

### DNS (recommended for custom domain)

Follow Google’s DNS TXT record instructions at your domain registrar.

### HTML meta tag (optional)

1. Copy the `content` value from Search Console’s HTML tag method.
2. Set at **build time** (Cloudflare dashboard → Workers → Settings → Variables, or CI env):

   `PUBLIC_GOOGLE_SITE_VERIFICATION=<your-token>`

3. Rebuild and deploy. Confirm the tag appears in the homepage HTML source.

### HTML file upload

1. Download the verification file from Search Console (e.g. `google123abcd.html`).
2. Place it in `public/` at the repo root (no renaming).
3. Rebuild and deploy. Open `https://overwatch2hacks.com/google123abcd.html` and confirm the file body matches Google’s expected string.

Do not commit real verification tokens to git unless your policy allows it; prefer dashboard secrets.

## 3. Submit the sitemap

1. Search Console → **Sitemaps**.
2. Submit: `https://overwatch2hacks.com/sitemap.xml`
3. After deploy, confirm **Success** and URL count matches `npm run build` output.

## 4. Inspect the homepage

1. **URL inspection** → enter `https://overwatch2hacks.com/`
2. Confirm Google can fetch the URL and sees indexable HTML (title, description, canonical).

## 5. Live URL test

1. From URL inspection, run **Test live URL**.
2. Review rendered HTML for main content, FAQ block, and product links.

## 6. Request indexing (important URLs)

Request indexing only after verification succeeds:

- `https://overwatch2hacks.com/`
- `https://overwatch2hacks.com/products/overwatch-2-cheats/`
- `https://overwatch2hacks.com/products/overwatch-2-cheats/elite/`
- `https://overwatch2hacks.com/blog/`
- `https://overwatch2hacks.com/faq/`

## 7. Monitoring

- **Pages** → indexing and canonical reports.
- **Core Web Vitals** (field data lags).
- **Security issues** and **Manual actions** (should be empty).

## 8. Bing (optional)

[Bing Webmaster Tools](https://www.bing.com/webmasters) — add site and submit the same sitemap URL.

## Local verification before deploy

```bash
npm run build
npm start
# separate terminal:
npm run validate:seo:local
```

Production (read-only, after deploy):

```bash
npm run validate:seo
```