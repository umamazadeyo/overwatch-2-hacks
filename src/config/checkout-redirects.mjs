const CATALOG_URL = 'https://overwatch2hacks.com/products/overwatch-2-cheats/';

/** Checkout destinations keyed by internal product id (no affiliate codes). */
export const CHECKOUT_URLS = {
  ow2: 'https://zadeyo.com/products/overwatch-2',
  hwidSpoofer: 'https://zadeyo.com/products/hwid-spoofer',
};

/** Checkout paths → external product URLs (used by Node serve + Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/overwatch-2', CHECKOUT_URLS.ow2],
  ['/go/overwatch-2/', CHECKOUT_URLS.ow2],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  // Retired product slugs → catalog
  ['/go/skin-changer', CATALOG_URL],
  ['/go/skin-changer/', CATALOG_URL],
  ['/go/ugc', CATALOG_URL],
  ['/go/ugc/', CATALOG_URL],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}
