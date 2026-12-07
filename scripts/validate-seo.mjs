#!/usr/bin/env node
/**
 * SEO regression validator — fetch sitemap URLs and assert crawl/metadata contracts.
 *
 * Usage:
 *   node scripts/validate-seo.mjs --base https://overwatch2hacks.com
 *   node scripts/validate-seo.mjs --base http://127.0.0.1:3000
 *   SEO_BASE_URL=http://127.0.0.1:3000 npm run validate:seo
 */
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../src/config/site.ts';

const args = process.argv.slice(2);
function argValue(flag) {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
}

const baseUrl = (argValue('--base') || process.env.SEO_BASE_URL || SITE_URL).replace(/\/$/, '');
const isLocalBase = /localhost|127\.0\.0\.1|^http:\/\//i.test(baseUrl);
const timeoutMs = Number(process.env.SEO_FETCH_TIMEOUT_MS || 15000);
const concurrency = Math.max(1, Math.min(8, Number(process.env.SEO_CONCURRENCY || 6)));
const distDir = path.resolve('dist');
const fromDist = args.includes('--from-dist');

/** @type {{ errors: string[], warnings: string[] }} */
const report = { errors: [], warnings: [] };

function mapFetchUrl(loc) {
  if (isLocalBase && loc.startsWith(SITE_URL)) {
    return `${baseUrl}${loc.slice(SITE_URL.length)}`;
  }
  return loc;
}

function joinBase(base, pathname) {
  const p = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base.replace(/\/$/, '')}${p}`;
}

function fail(msg) {
  report.errors.push(msg);
}
function warn(msg) {
  report.warnings.push(msg);
}

function absUrl(href, origin) {
  if (!href) return null;
  if (href.startsWith('http://') || href.startsWith('https://')) return href;
  if (href.startsWith('//')) return `https:${href}`;
  if (href.startsWith('/')) return `${origin}${href}`;
  return `${origin}/${href}`;
}

async function fetchWithTimeout(url, opts = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...opts, signal: controller.signal, redirect: 'follow' });
  } finally {
    clearTimeout(timer);
  }
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function firstMatch(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : null;
}

function allMatches(html, re) {
  const flags = re.flags.includes('g') ? re.flags : `${re.flags}g`;
  const globalRe = new RegExp(re.source, flags);
  return [...html.matchAll(globalRe)].map((m) => (m[1] ?? m[0] ?? '').trim());
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function parseJsonLdScripts(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    try {
      blocks.push(JSON.parse(m[1]));
    } catch (e) {
      blocks.push({ __parseError: String(e) });
    }
  }
  return blocks;
}

function hasH1(html) {
  return /<h1[\s>]/i.test(html);
}

function imgMissingAlt(html) {
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
  let missing = 0;
  for (const [tag] of imgs) {
    if (!/\balt\s*=/i.test(tag)) missing += 1;
  }
  return missing;
}

async function loadHtml(url) {
  if (fromDist) {
    const pathname = new URL(url).pathname;
    let file = pathname;
    if (file.endsWith('/')) file += 'index.html';
    if (!path.extname(file)) file += '.html';
    const filePath = path.join(distDir, file.replace(/^\//, ''));
    if (!fs.existsSync(filePath)) {
      fail(`[file] missing dist HTML for ${url} (${filePath})`);
      return null;
    }
    return fs.readFileSync(filePath, 'utf8');
  }

  let res;
  try {
    res = await fetchWithTimeout(url);
  } catch (e) {
    fail(`[fetch] ${url} — ${e.message}`);
    return null;
  }

  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('text/html')) {
    fail(`[content-type] ${url} expected text/html, got ${ct || '(none)'}`);
  }

  const xRobots = res.headers.get('x-robots-tag') || '';
  if (/noindex/i.test(xRobots)) {
    fail(`[x-robots-tag] ${url} has noindex header: ${xRobots}`);
  }

  return res.text();
}

async function validatePage(url, origin) {
  const html = await loadHtml(url);
  if (html == null) return null;
  const titles = allMatches(html, /<title[^>]*>([^<]*)<\/title>/i);
  if (titles.length !== 1) {
    fail(`[title] ${url} expected exactly 1 <title>, found ${titles.length}`);
  }
  const title = titles[0] || '';
  if (!title) fail(`[title] ${url} empty title`);

  const descriptionTags = allMatches(html, /<meta[^>]+name=["']description["'][^>]*>/gi);
  const descriptions = descriptionTags.map((tag) => {
    const c = tag.match(/content=["']([^"']*)["']/i);
    return c ? c[1].trim() : '';
  });
  if (descriptions.length !== 1) {
    fail(`[description] ${url} expected 1 meta description, found ${descriptions.length}`);
  } else if (!descriptions[0]) {
    fail(`[description] ${url} empty meta description`);
  }

  const canonicalTags = allMatches(html, /<link[^>]+rel=["']canonical["'][^>]*>/gi);
  const canonicals = canonicalTags.map((tag) => {
    const h = tag.match(/href=["']([^"']*)["']/i);
    return h ? h[1].trim() : '';
  });
  if (canonicals.length !== 1) {
    fail(`[canonical] ${url} expected 1 canonical link, found ${canonicals.length}`);
  }
  const canonical = canonicals[0];
  if (canonical && !canonical.startsWith('https://')) {
    fail(`[canonical] ${url} canonical must be absolute HTTPS: ${canonical}`);
  }
  if (canonical && /workers\.dev/i.test(canonical)) {
    fail(`[canonical] ${url} must not use workers.dev: ${canonical}`);
  }
  if (fromDist && canonical && !canonical.startsWith(SITE_URL)) {
    fail(`[canonical] ${url} must use ${SITE_URL}, got ${canonical}`);
  }
  if (
    !isLocalBase &&
    canonical &&
    /localhost|127\.0\.0\.1/i.test(canonical)
  ) {
    fail(`[canonical] ${url} canonical points to localhost: ${canonical}`);
  }

  const robotsMeta =
    firstMatch(html, /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i) ||
    firstMatch(html, /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']robots["']/i);
  if (robotsMeta && /noindex/i.test(robotsMeta)) {
    fail(`[robots] ${url} has meta noindex: ${robotsMeta}`);
  }

  if (!hasH1(html)) {
    fail(`[h1] ${url} missing <h1>`);
  }

  const missingAlt = imgMissingAlt(html);
  if (missingAlt > 0) {
    warn(`[img-alt] ${url} has ${missingAlt} <img> without alt`);
  }

  if (/localhost|127\.0\.0\.1/i.test(html) && !url.includes('127.0.0.1')) {
    warn(`[content] ${url} HTML references localhost`);
  }

  const ogTitle = firstMatch(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i);
  const ogUrl = firstMatch(html, /<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']*)["']/i);
  if (!ogTitle) warn(`[og] ${url} missing og:title`);
  if (!ogUrl) warn(`[og] ${url} missing og:url`);

  const jsonLd = parseJsonLdScripts(html);
  for (const block of jsonLd) {
    if (block.__parseError) {
      fail(`[json-ld] ${url} malformed JSON-LD: ${block.__parseError}`);
    }
  }

  const internalLinks = [
    ...html.matchAll(/\bhref=["'](\/[^"'#]*\/?)["']/gi),
  ].map((m) => absUrl(m[1], origin));

  return {
    url,
    title,
    description: descriptions[0],
    canonical,
    internalLinks: [...new Set(internalLinks.filter(Boolean))],
    jsonLd,
  };
}

async function pool(items, limit, worker) {
  const results = [];
  let i = 0;
  async function run() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

async function main() {
  console.log(`SEO validator — base URL: ${baseUrl}`);

  if (!fs.existsSync(distDir)) {
    warn('dist/ not found; run npm run build first for offline checks.');
  }

  let sitemapLocs = [];

  if (fromDist) {
    const robotsPath = path.join(distDir, 'robots.txt');
    const sitemapPath = path.join(distDir, 'sitemap.xml');
    if (!fs.existsSync(robotsPath)) fail('[robots.txt] dist/robots.txt missing');
    else {
      const robots = fs.readFileSync(robotsPath, 'utf8');
      if (!/User-agent:/i.test(robots)) fail('[robots.txt] missing User-agent directive');
      const sm = robots.match(/Sitemap:\s*(\S+)/i);
      if (!sm) fail('[robots.txt] missing Sitemap directive');
      else if (sm[1] !== `${SITE_URL}/sitemap.xml`) {
        fail(`[robots.txt] expected Sitemap: ${SITE_URL}/sitemap.xml, got ${sm[1]}`);
      }
    }
    if (!fs.existsSync(sitemapPath)) fail('[sitemap.xml] dist/sitemap.xml missing');
    else {
      const xml = fs.readFileSync(sitemapPath, 'utf8');
      sitemapLocs = extractLocs(xml).map(mapFetchUrl);
      for (const loc of sitemapLocs) {
        if (/workers\.dev/i.test(loc)) {
          fail(`[sitemap.xml] must not list workers.dev URL: ${loc}`);
        }
        if (!loc.startsWith(SITE_URL)) {
          fail(`[sitemap.xml] URL must use ${SITE_URL}: ${loc}`);
        }
      }
    }
  } else {
    const robotsUrl = joinBase(baseUrl, '/robots.txt');
    const sitemapUrl = joinBase(baseUrl, '/sitemap.xml');

    try {
      const robotsRes = await fetchWithTimeout(robotsUrl);
      if (robotsRes.status !== 200) {
        fail(`[robots.txt] ${robotsUrl} returned HTTP ${robotsRes.status}`);
      } else {
        const robots = await robotsRes.text();
        if (!/User-agent:/i.test(robots)) fail('[robots.txt] missing User-agent directive');
        const sm = robots.match(/Sitemap:\s*(\S+)/i);
        if (!sm) fail('[robots.txt] missing Sitemap directive');
        else if (!isLocalBase && !sm[1].startsWith('https://')) {
          fail(`[robots.txt] Sitemap must be HTTPS: ${sm[1]}`);
        }
      }
    } catch (e) {
      fail(`[robots.txt] ${robotsUrl} — ${e.message}`);
    }

    try {
      const smRes = await fetchWithTimeout(sitemapUrl);
      if (smRes.status !== 200) {
        fail(`[sitemap.xml] ${sitemapUrl} returned HTTP ${smRes.status}`);
      } else {
        const xml = await smRes.text();
        if (!xml.includes('<urlset') && !xml.includes('<sitemapindex')) {
          fail('[sitemap.xml] invalid or empty sitemap document');
        }
        sitemapLocs = extractLocs(xml).map(mapFetchUrl);
        if (sitemapLocs.length === 0) fail('[sitemap.xml] no <loc> entries');
        if (sitemapLocs.length > 500) fail(`[sitemap.xml] too many URLs (${sitemapLocs.length}); cap 500`);
      }
    } catch (e) {
      fail(`[sitemap.xml] ${sitemapUrl} — ${e.message}`);
    }

    const probe404 = joinBase(baseUrl, `/seo-validator-nonexistent-${Date.now()}/`);
    try {
      const r404 = await fetchWithTimeout(probe404);
      if (r404.status !== 404) {
        fail(`[404] ${probe404} expected HTTP 404, got ${r404.status}`);
      }
    } catch (e) {
      fail(`[404] probe failed — ${e.message}`);
    }
  }

  const pages = await pool(sitemapLocs, concurrency, (loc) => validatePage(loc, baseUrl));
  const byTitle = new Map();
  const byDesc = new Map();
  const checkedLinks = new Set();

  for (const page of pages) {
    if (!page) continue;
    if (
      !isLocalBase &&
      page.canonical &&
      page.url.replace(/\/$/, '') !== page.canonical.replace(/\/$/, '')
    ) {
      warn(`[canonical-mismatch] page ${page.url} canonical ${page.canonical}`);
    }
    if (byTitle.has(page.title)) {
      warn(`[duplicate-title] "${page.title}" — ${byTitle.get(page.title)} and ${page.url}`);
    } else {
      byTitle.set(page.title, page.url);
    }
    if (byDesc.has(page.description)) {
      warn(`[duplicate-description] on ${byDesc.get(page.description)} and ${page.url}`);
    } else {
      byDesc.set(page.description, page.url);
    }
    for (const link of page.internalLinks.slice(0, 40)) {
      if (!link.startsWith(baseUrl)) continue;
      if (checkedLinks.has(link)) continue;
      checkedLinks.add(link);
    }
  }

  const linkSample = fromDist ? [] : [...checkedLinks].slice(0, 80);
  await pool(linkSample, concurrency, async (link) => {
    if (sitemapLocs.includes(link)) return;
    if (link.includes('/go/')) return;
    try {
      const r = await fetchWithTimeout(link);
      if (r.status >= 400) {
        warn(`[internal-link] ${link} returned HTTP ${r.status} (not in sitemap)`);
      }
    } catch (e) {
      warn(`[internal-link] ${link} — ${e.message}`);
    }
  });

  const redirectChecks = [
    ['/cheats/compare/', '/blog/overwatch-2-hacks-complete-product-comparison/'],
    ['/blog/aimbot-menu/', '/blog/overwatch-2-aimbot-comparing-options/'],
    ['/contact/', '/support/'],
  ];
  if (!fromDist) for (const [from, toPath] of redirectChecks) {
    const fromUrl = joinBase(baseUrl, from);
    try {
      const r = await fetchWithTimeout(fromUrl, { redirect: 'manual' });
      const loc = r.headers.get('location') || '';
      if (r.status >= 300 && r.status < 400) {
        if (!loc.includes(toPath.replace(/\/$/, ''))) {
          warn(`[redirect] ${fromUrl} → ${loc} (expected path containing ${toPath})`);
        }
      } else {
        const body = await r.text();
        if (!body.includes(toPath) && !body.includes('Redirecting')) {
          warn(`[redirect] ${fromUrl} HTTP ${r.status}, could not verify target ${toPath}`);
        }
      }
    } catch (e) {
      warn(`[redirect] ${fromUrl} — ${e.message}`);
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Sitemap URLs checked: ${sitemapLocs.length}`);
  console.log(`Errors: ${report.errors.length}`);
  console.log(`Warnings: ${report.warnings.length}`);
  for (const e of report.errors) console.log(`ERROR: ${e}`);
  for (const w of report.warnings) console.log(`WARN: ${w}`);

  if (report.errors.length > 0) {
    process.exit(1);
  }
  console.log('\nSEO validation passed (no critical errors).');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});