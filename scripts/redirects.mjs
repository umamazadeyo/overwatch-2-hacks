/** Static path redirects (301). Keys are pathname without query/hash. */
export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/faq', '/faq/'],
  ['/cheats', '/products/overwatch-2-cheats/'],
  ['/cheats/', '/products/overwatch-2-cheats/'],
  ['/cheats/lite', '/products/overwatch-2-cheats/'],
  ['/cheats/lite/', '/products/overwatch-2-cheats/'],
  ['/cheats/pro', '/products/overwatch-2-cheats/'],
  ['/cheats/pro/', '/products/overwatch-2-cheats/'],
  ['/cheats/elite', '/products/overwatch-2-cheats/elite/'],
  ['/cheats/elite/', '/products/overwatch-2-cheats/elite/'],
  ['/cheats/compare', '/blog/pc-product-comparison/'],
  ['/cheats/compare/', '/blog/pc-product-comparison/'],
  ['/products/overwatch-2-cheats/utilities', '/products/overwatch-2-cheats/utilities/'],
  ['/products/overwatch-2-cheats', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/account-recovery', '/products/overwatch-2-cheats/ugc/'],
  ['/products/overwatch-2-cheats/account-recovery/', '/products/overwatch-2-cheats/ugc/'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}
