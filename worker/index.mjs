/**
 * Cloudflare Worker entry: serve static assets and tag *.workers.dev with noindex.
 * Canonical URLs, sitemaps, and metadata always use PUBLIC_SITE_ORIGIN (overwatch2hacks.com).
 */

/** @param {string} hostname */
function isWorkersDevHostname(hostname) {
  return hostname === 'workers.dev' || hostname.endsWith('.workers.dev');
}

/** @param {Response} response */
function withWorkersDevNoIndex(response) {
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex');

  if (response.status === 304) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  /** @param {Request} request @param {{ ASSETS: { fetch: typeof fetch } }} env */
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const hostname = new URL(request.url).hostname;

    if (!isWorkersDevHostname(hostname)) {
      return response;
    }

    return withWorkersDevNoIndex(response);
  },
};