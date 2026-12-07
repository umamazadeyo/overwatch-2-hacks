import { PRODUCT_BASE } from '../config/site';
import { checkoutForSlug, checkoutPath } from '../config/checkout';
import type { IconName } from '../components/icons/types';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

export const heroSlides: ProductSlide[] = [
  {
    "caption": "Player ESP",
    "alt": "Overwatch 2 visual settings preview",
    "captionDesc": "Inspect the visuals panel alongside the gameplay previews.",
    "src": "/images/blog/zadeyo-overwatch2-1-visuals.webp"
  },
  {
    "caption": "Aimbot",
    "alt": "Overwatch 2 aim settings preview",
    "captionDesc": "Examine the aim panel in the Overwatch 2 product gallery.",
    "src": "/images/blog/zadeyo-overwatch2-2-aimbot.webp"
  },
  {
    "caption": "Miscellaneous settings",
    "alt": "Overwatch 2 menu overview preview",
    "captionDesc": "Find the separate miscellaneous tab in the software gallery.",
    "src": "/images/blog/zadeyo-overwatch2-3-misc.webp"
  },
  {
    "caption": "Training bay",
    "alt": "Overwatch 2 practice range preview",
    "captionDesc": "Compare the HUD against the pale background of the training bay.",
    "src": "/images/blog/icy-hangar-training-bay-hud.webp"
  },
  {
    "caption": "Havana",
    "alt": "Overwatch 2 payload maps preview",
    "captionDesc": "See the street lighting in the Havana payload screenshot.",
    "src": "/images/blog/havana-night-payload-showdown.webp"
  },
  {
    "caption": "Courtyard",
    "alt": "Overwatch 2 sight picture preview",
    "captionDesc": "Look through the gold sight in the courtyard image.",
    "src": "/images/blog/crisp-gold-sight-sci-fi-courtyard-1.webp"
  },
  {
    "caption": "PC gameplay",
    "alt": "Overwatch 2 hero perspective preview",
    "captionDesc": "Browse the first-person gameplay stills in the gallery.",
    "src": "/images/blog/overwatch1.webp"
  }
];
export const productPages: ProductPage[] = [
  {
    "slug": "elite",
    "title": "Overwatch 2 PC Software",
    "subtitle": "Aim and visual menus",
    "desc": "Compare the Overwatch 2 aimbot, ESP and miscellaneous menu screenshots in one gallery.",
    "name": "Elite",
    "kind": "tier",
    "category": "Aim and visual menus",
    "badge": "PC",
    "features": [
      "Adjustable aim smoothness and FOV",
      "Primary and secondary aim keys",
      "Player boxes, skeletons and hero names",
      "Health, distance and ultimate charge",
      "Save and load configurations"
    ],
    "more": 0,
    "images": [
      {
        "caption": "Aimbot",
        "alt": "Overwatch 2 aim settings preview",
        "captionDesc": "Examine the aim panel in the Overwatch 2 product gallery.",
        "src": "/images/blog/zadeyo-overwatch2-2-aimbot.webp"
      },
      {
        "caption": "Player ESP",
        "alt": "Overwatch 2 visual settings preview",
        "captionDesc": "Inspect the visuals panel alongside the gameplay previews.",
        "src": "/images/blog/zadeyo-overwatch2-1-visuals.webp"
      },
      {
        "caption": "Miscellaneous settings",
        "alt": "Overwatch 2 menu overview preview",
        "captionDesc": "Find the separate miscellaneous tab in the software gallery.",
        "src": "/images/blog/zadeyo-overwatch2-3-misc.webp"
      }
    ],
    "overview": {
      "title": "Aim and visual menus",
      "paragraphs": [
        "Compare the Overwatch 2 aimbot, ESP and miscellaneous menu screenshots in one gallery."
      ]
    },
    "acquisition": {
      "title": "Access Overwatch 2 PC Software",
      "steps": [
        {
          "num": "01",
          "title": "Review the listing",
          "desc": "Check the product name and access options."
        },
        {
          "num": "02",
          "title": "Open checkout",
          "desc": "Continue from the Buy now button on this page."
        }
      ]
    },
    "fullFeatures": [
      "Aim settings screenshot",
      "Visual settings screenshot",
      "Miscellaneous settings screenshot"
    ],
    "goodToKnow": "The gallery includes separate screenshots for aim and visual settings.",
    "limitations": "Check the seller’s listing for the current product specifications.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Check the PC requirements on the linked product listing."
      }
    ],
    "body": [
      {
        "type": "h2",
        "text": "Aim and visual menus"
      },
      {
        "type": "p",
        "text": "Compare the Overwatch 2 aimbot, ESP and miscellaneous menu screenshots in one gallery."
      }
    ],
    "relatedBlogSlugs": [
      "best-overwatch-2-hacks-comparing-options",
      "overwatch-2-aimbot-comparing-options",
      "overwatch-2-esp-exploring-features",
      "overwatch-2-hacks-complete-product-comparison",
      "overwatch-2-aimbot-esp-right-combination",
      "overwatch-2-hacks-features-product-options"
    ]
  },
  {
    "slug": "hwid-spoofer",
    "title": "HWID Spoofer",
    "subtitle": "Hardware ID utility",
    "desc": "Review the standalone hardware ID utility and its dedicated checkout.",
    "name": "HWID Spoofer",
    "kind": "utility",
    "category": "Hardware ID utility",
    "badge": "PC",
    "features": [
      "Hardware ID profile tools",
      "Identifier checks",
      "Compatibility checklist",
      "Dedicated utility checkout"
    ],
    "more": 0,
    "images": [
      {
        "caption": "Training bay",
        "alt": "Overwatch 2 practice range preview",
        "captionDesc": "Compare the HUD against the pale background of the training bay.",
        "src": "/images/blog/icy-hangar-training-bay-hud.webp"
      },
      {
        "caption": "Havana",
        "alt": "Overwatch 2 payload maps preview",
        "captionDesc": "See the street lighting in the Havana payload screenshot.",
        "src": "/images/blog/havana-night-payload-showdown.webp"
      }
    ],
    "overview": {
      "title": "Hardware ID utility",
      "paragraphs": [
        "Review the standalone hardware ID utility and its dedicated checkout."
      ]
    },
    "acquisition": {
      "title": "Access HWID Spoofer",
      "steps": [
        {
          "num": "01",
          "title": "Review the listing",
          "desc": "Check the product name and access options."
        },
        {
          "num": "02",
          "title": "Open checkout",
          "desc": "Continue from the Buy now button on this page."
        }
      ]
    },
    "fullFeatures": [
      "Hardware ID utility"
    ],
    "goodToKnow": "This utility has its own product listing.",
    "limitations": "Check the seller’s listing for the current product specifications.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Check the PC requirements on the linked product listing."
      }
    ],
    "body": [
      {
        "type": "h2",
        "text": "Hardware ID utility"
      },
      {
        "type": "p",
        "text": "Review the standalone hardware ID utility and its dedicated checkout."
      }
    ],
    "relatedBlogSlugs": [
      "overwatch-2-hacks-complete-product-comparison",
      "overwatch-2-hacks-windows-pc-product-comparison",
      "where-to-buy-overwatch-2-hacks-for-pc"
    ]
  },
  {
    "slug": "ugc",
    "title": "UGC",
    "subtitle": "Account support utility",
    "desc": "Browse the UGC account support listing and its access option.",
    "name": "UGC",
    "kind": "utility",
    "category": "Account support utility",
    "badge": "PC",
    "features": [
      "Account support workflows",
      "Case documentation",
      "Progress tracking",
      "One-time access option"
    ],
    "more": 0,
    "images": [
      {
        "caption": "Training bay",
        "alt": "Overwatch 2 practice range preview",
        "captionDesc": "Compare the HUD against the pale background of the training bay.",
        "src": "/images/blog/icy-hangar-training-bay-hud.webp"
      },
      {
        "caption": "Havana",
        "alt": "Overwatch 2 payload maps preview",
        "captionDesc": "See the street lighting in the Havana payload screenshot.",
        "src": "/images/blog/havana-night-payload-showdown.webp"
      }
    ],
    "overview": {
      "title": "Account support utility",
      "paragraphs": [
        "Browse the UGC account support listing and its access option."
      ]
    },
    "acquisition": {
      "title": "Access UGC",
      "steps": [
        {
          "num": "01",
          "title": "Review the listing",
          "desc": "Check the product name and access options."
        },
        {
          "num": "02",
          "title": "Open checkout",
          "desc": "Continue from the Buy now button on this page."
        }
      ]
    },
    "fullFeatures": [
      "Account support utility"
    ],
    "goodToKnow": "This utility has its own product listing.",
    "limitations": "Check the seller’s listing for the current product specifications.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Check the PC requirements on the linked product listing."
      }
    ],
    "body": [
      {
        "type": "h2",
        "text": "Account support utility"
      },
      {
        "type": "p",
        "text": "Browse the UGC account support listing and its access option."
      }
    ],
    "relatedBlogSlugs": [
      "overwatch-2-cheats-finding-right-product",
      "ow2-hacks-exploring-product-options"
    ]
  },
  {
    "slug": "unlock-all",
    "title": "Skin Changer",
    "subtitle": "Cosmetic utility",
    "desc": "Explore the separate cosmetic utility and open its product listing.",
    "name": "Skin Changer",
    "kind": "utility",
    "category": "Cosmetic utility",
    "badge": "PC",
    "features": [
      "Hero appearance previews",
      "Cosmetic selection",
      "Loadout management",
      "Standalone cosmetic access"
    ],
    "more": 0,
    "images": [
      {
        "caption": "Training bay",
        "alt": "Overwatch 2 practice range preview",
        "captionDesc": "Compare the HUD against the pale background of the training bay.",
        "src": "/images/blog/icy-hangar-training-bay-hud.webp"
      },
      {
        "caption": "Havana",
        "alt": "Overwatch 2 payload maps preview",
        "captionDesc": "See the street lighting in the Havana payload screenshot.",
        "src": "/images/blog/havana-night-payload-showdown.webp"
      }
    ],
    "overview": {
      "title": "Cosmetic utility",
      "paragraphs": [
        "Explore the separate cosmetic utility and open its product listing."
      ]
    },
    "acquisition": {
      "title": "Access Skin Changer",
      "steps": [
        {
          "num": "01",
          "title": "Review the listing",
          "desc": "Check the product name and access options."
        },
        {
          "num": "02",
          "title": "Open checkout",
          "desc": "Continue from the Buy now button on this page."
        }
      ]
    },
    "fullFeatures": [
      "Cosmetic utility"
    ],
    "goodToKnow": "This utility has its own product listing.",
    "limitations": "Check the seller’s listing for the current product specifications.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "Check the PC requirements on the linked product listing."
      }
    ],
    "body": [
      {
        "type": "h2",
        "text": "Cosmetic utility"
      },
      {
        "type": "p",
        "text": "Explore the separate cosmetic utility and open its product listing."
      }
    ],
    "relatedBlogSlugs": [
      "overwatch-2-cheats-choosing-right-features",
      "overwatch-2-cheat-software-comparing-features"
    ]
  }
].map(product => ({ ...product, buyUrl: checkoutForSlug(product.slug) })) as ProductPage[];
export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const productHub = {path: PRODUCT_BASE,title:'Overwatch 2 software catalog',subtitle:'PC software and standalone utilities',description:'Compare the gameplay software with separate utility listings.',buyUrl:checkoutPath('ow2')};
