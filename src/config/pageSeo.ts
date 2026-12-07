export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": {
    "title": "Overwatch 2 Hacks and Cheats for PC",
    "description": "Get Overwatch 2 hacks and cheats for PC, featuring aimbot, player ESP, wallhack and other gameplay features. Explore available products, Windows compatibility and setup guides."
  },
  "/products/overwatch-2-cheats/": {
    "title": "Overwatch 2 Cheats Catalog | PC Software & Utilities",
    "description": "Elite PC software with aim and ESP menus, plus HWID Spoofer. Each product has its own page."
  },
  "/products/overwatch-2-cheats/utilities/": {
    "title": "HWID Spoofer | PC Utility",
    "description": "Compare HWID Spoofer — the separate utility on this site — then open its product page."
  },
  "/faq/": {
    "title": "Overwatch 2 Hacks FAQ | PC Products & Features",
    "description": "Overwatch 2 PC products, Elite aim and ESP, utilities, and catalog shopping."
  },
  "/forum/": {
    "title": "Overwatch 2 Community | Product Discussions",
    "description": "Community posts about product photos, blog guides, and checkout pages."
  },
  "/blog/": {
    "title": "Overwatch 2 Product Guides | Aim & Visual Previews",
    "description": "Guides on aim, ESP, and Overwatch 2 products with links to Elite photos and the catalog."
  },
  "/support/": {
    "title": "Contact Overwatch 2 Product Support",
    "description": "Discord, FAQ, and what to put in a support message."
  },
  "/about/": {
    "title": "About Overwatch 2 Hacks",
    "description": "PC Overwatch 2 products, menu photos, and product guides."
  },
  "/terms/": {
    "title": "Terms & Conditions",
    "description": "Rules for using this site and buying through linked checkout."
  },
  "/privacy/": {
    "title": "Privacy Policy",
    "description": "What we collect on this site and how we use it."
  },
  "/products/overwatch-2-cheats/elite/": {
    "title": "Overwatch 2 PC Software | Product Details",
    "description": "Aim, ESP, and misc menu photos on one Elite page."
  },
  "/products/overwatch-2-cheats/hwid-spoofer/": {
    "title": "HWID Spoofer | Product Details",
    "description": "HWID helper with its own page and checkout."
  }
};
export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}