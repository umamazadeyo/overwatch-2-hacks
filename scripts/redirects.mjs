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
  ['/cheats/compare', '/blog/overwatch-2-hacks-complete-product-comparison/'],
  ['/cheats/compare/', '/blog/overwatch-2-hacks-complete-product-comparison/'],
  ['/blog/aimbot-menu', '/blog/overwatch-2-aimbot-comparing-options/'],
  ['/blog/aimbot-menu/', '/blog/overwatch-2-aimbot-comparing-options/'],
  ['/blog/player-esp-gallery', '/blog/overwatch-2-esp-exploring-features/'],
  ['/blog/player-esp-gallery/', '/blog/overwatch-2-esp-exploring-features/'],
  ['/blog/pc-product-comparison', '/blog/overwatch-2-hacks-complete-product-comparison/'],
  ['/blog/pc-product-comparison/', '/blog/overwatch-2-hacks-complete-product-comparison/'],
  ['/blog/havana-payload-preview', '/blog/overwatch-2-wallhack-product-features/'],
  ['/blog/havana-payload-preview/', '/blog/overwatch-2-wallhack-product-features/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/products/overwatch-2-cheats/utilities', '/products/overwatch-2-cheats/utilities/'],
  ['/products/overwatch-2-cheats', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/account-recovery', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/account-recovery/', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/ugc', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/ugc/', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/unlock-all', '/products/overwatch-2-cheats/'],
  ['/products/overwatch-2-cheats/unlock-all/', '/products/overwatch-2-cheats/'],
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
