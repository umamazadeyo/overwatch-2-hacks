export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": {
    "title": "Overwatch 2 Hacks for PC | Aimbot & ESP",
    "description": "Compare Overwatch 2 cheat software for PC. Explore the aimbot and player ESP screenshots, then open the product details for a closer look."
  },
  "/products/overwatch-2-cheats/": {
    "title": "Overwatch 2 Cheats Catalog | PC Software & Utilities",
    "description": "Browse the software catalog and select a product to see its features and screenshots."
  },
  "/products/overwatch-2-cheats/utilities/": {
    "title": "PC Utility Comparison | HWID, UGC & Cosmetics",
    "description": "Compare the three standalone utilities by purpose and open the corresponding product details."
  },
  "/faq/": {
    "title": "Overwatch 2 Hacks FAQ | PC Products & Features",
    "description": "Frequently asked questions about overwatch 2 hacks, PC products, features, aimbot and ESP listings, and the product catalog."
  },
  "/forum/": {
    "title": "Overwatch 2 Community | Product Discussions",
    "description": "Browse community questions about PC software, product screenshots and the catalog."
  },
  "/blog/": {
    "title": "Overwatch 2 Product Guides | Aim & Visual Previews",
    "description": "Review PC software screenshots and compare catalog options."
  },
  "/support/": {
    "title": "Contact Overwatch 2 Product Support",
    "description": "Find checkout help, Discord support and answers to common product questions."
  },
  "/about/": {
    "title": "About Overwatch 2 Hacks",
    "description": "Overwatch 2 software, gameplay galleries and product guides for PC."
  },
  "/terms/": {
    "title": "Terms & Conditions",
    "description": "Terms for using the catalog and accessing third-party product listings."
  },
  "/privacy/": {
    "title": "Privacy Policy",
    "description": "How this website uses contact information, analytics and cookies."
  },
  "/products/overwatch-2-cheats/elite/": {
    "title": "Overwatch 2 PC Software | Product Details",
    "description": "Compare the Overwatch 2 aimbot, ESP and miscellaneous menu screenshots in one gallery."
  },
  "/products/overwatch-2-cheats/hwid-spoofer/": {
    "title": "HWID Spoofer | Product Details",
    "description": "Review the standalone hardware ID utility and its dedicated checkout."
  },
  "/products/overwatch-2-cheats/ugc/": {
    "title": "UGC | Product Details",
    "description": "Browse the UGC account support listing and its access option."
  },
  "/products/overwatch-2-cheats/unlock-all/": {
    "title": "Skin Changer | Product Details",
    "description": "Explore the separate cosmetic utility and open its product listing."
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
