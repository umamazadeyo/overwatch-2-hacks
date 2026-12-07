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
    "captionDesc": "See the visuals tab next to gameplay shots.",
    "src": "/images/blog/zadeyo-overwatch2-1-visuals.webp"
  },
  {
    "caption": "Aimbot",
    "alt": "Overwatch 2 aim settings preview",
    "captionDesc": "See the aim tab photo in the gallery.",
    "src": "/images/blog/zadeyo-overwatch2-2-aimbot.webp"
  },
  {
    "caption": "Miscellaneous settings",
    "alt": "Overwatch 2 menu overview preview",
    "captionDesc": "Misc settings sit on their own tab.",
    "src": "/images/blog/zadeyo-overwatch2-3-misc.webp"
  },
  {
    "caption": "Training bay",
    "alt": "Overwatch 2 practice range preview",
    "captionDesc": "Training map shot — easy to see the HUD.",
    "src": "/images/blog/icy-hangar-training-bay-hud.webp"
  },
  {
    "caption": "Havana",
    "alt": "Overwatch 2 payload maps preview",
    "captionDesc": "Havana night shot for map lighting.",
    "src": "/images/blog/havana-night-payload-showdown.webp"
  },
  {
    "caption": "Courtyard",
    "alt": "Overwatch 2 sight picture preview",
    "captionDesc": "Courtyard shot through the gold sight.",
    "src": "/images/blog/crisp-gold-sight-sci-fi-courtyard-1.webp"
  },
  {
    "caption": "PC gameplay",
    "alt": "Overwatch 2 hero perspective preview",
    "captionDesc": "First-person gameplay stills.",
    "src": "/images/blog/overwatch1.webp"
  }
];
/** Homepage and catalog grid — four 2×2 cards; detail pages stay on Elite + HWID. */
export interface CatalogCardProduct {
  slug: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  badge: string;
  label: string;
  icon: IconName;
  detailSlug: string;
  buyUrl: string;
  variant?: ProductPage['variant'];
}

export const catalogCards: CatalogCardProduct[] = [
  {
    slug: 'aimbot',
    title: 'Aimbot',
    subtitle: 'Smoothing, FOV and aim keys',
    desc: 'Aim tab settings on Elite: two keys, smoothness, FOV, bone pick, and target priority.',
    features: [
      'Primary and secondary aim keys',
      'Smoothness and FOV sliders',
      'Bone pick and target priority',
    ],
    more: 0,
    badge: 'PC',
    label: 'Elite menus',
    icon: 'crosshair',
    detailSlug: 'elite',
    buyUrl: checkoutForSlug('elite'),
    variant: 'popular',
  },
  {
    slug: 'player-esp',
    title: 'Player ESP',
    subtitle: 'Boxes, skeletons and hero names',
    desc: 'Visuals tab on Elite: player boxes, skeletons, names, health, distance, and ult charge.',
    features: [
      'Player boxes and skeletons',
      'Hero names on screen',
      'Health, distance and ultimate charge',
    ],
    more: 0,
    badge: 'PC',
    label: 'Elite menus',
    icon: 'eye',
    detailSlug: 'elite',
    buyUrl: checkoutForSlug('elite'),
  },
  {
    slug: 'hwid-spoofer',
    title: 'HWID Spoofer',
    subtitle: 'Hardware ID utility',
    desc: 'HWID helper with its own page and checkout — separate from Elite fight menus.',
    features: [
      'HWID profile tools',
      'ID checks',
      'PC checklist',
      'Separate checkout page',
    ],
    more: 0,
    badge: 'PC',
    label: 'Utility',
    icon: 'systemUtility',
    detailSlug: 'hwid-spoofer',
    buyUrl: checkoutForSlug('hwid-spoofer'),
  },
  {
    slug: 'configuration',
    title: 'Configuration',
    subtitle: 'Save and load profiles',
    desc: 'Misc tab on Elite: save and load configs and set menu hotkeys — see the misc screenshot.',
    features: [
      'Save and load settings',
      'Menu hotkeys',
      'Same Elite checkout as aim and ESP',
    ],
    more: 0,
    badge: 'PC',
    label: 'Elite menus',
    icon: 'settings',
    detailSlug: 'elite',
    buyUrl: checkoutForSlug('elite'),
  },
];

export const productPages: ProductPage[] = [
  {
    "slug": "elite",
    "title": "Overwatch 2 PC Software",
    "subtitle": "Aim and visual menus",
    "desc": "Aim, ESP, and misc menu photos are all on one Elite page.",
    "name": "Elite",
    "kind": "tier",
    "category": "Aim and visual menus",
    "badge": "PC",
    "features": [
      "Adjustable aim smoothness and FOV",
      "Primary and secondary aim keys",
      "Player boxes, skeletons and hero names",
      "Health, distance and ultimate charge",
      "Save and load your settings"
    ],
    "more": 0,
    "images": [
      {
        "caption": "Aimbot",
        "alt": "Overwatch 2 aim settings preview",
        "captionDesc": "See the aim tab photo in the gallery.",
        "src": "/images/blog/zadeyo-overwatch2-2-aimbot.webp"
      },
      {
        "caption": "Player ESP",
        "alt": "Overwatch 2 visual settings preview",
        "captionDesc": "See the visuals tab next to gameplay shots.",
        "src": "/images/blog/zadeyo-overwatch2-1-visuals.webp"
      },
      {
        "caption": "Miscellaneous settings",
        "alt": "Overwatch 2 menu overview preview",
        "captionDesc": "Misc settings sit on their own tab.",
        "src": "/images/blog/zadeyo-overwatch2-3-misc.webp"
      }
    ],
    "overview": {
      "title": "Aim and visual menus",
      "paragraphs": [
        "Aim, ESP, and misc menu photos are all on one Elite page."
      ]
    },
    "acquisition": {
      "title": "How to get Elite",
      "steps": [
        {
          "num": "01",
          "title": "Read the page",
          "desc": "Check the product name and what the photos show."
        },
        {
          "num": "02",
          "title": "Buy",
          "desc": "Click Buy now on this same page."
        }
      ]
    },
    "fullFeatures": [
      "Aim settings screenshot",
      "Visual settings screenshot",
      "Miscellaneous settings screenshot"
    ],
    "goodToKnow": "The gallery has separate aim and visuals photos.",
    "limitations": "Read the seller page for the latest specs.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "PC requirements are on the linked seller page."
      }
    ],
    "body": [
      {
        "type": "h2",
        "text": "Aim and visual menus"
      },
      {
        "type": "p",
        "text": "Aim, ESP, and misc menu photos are all on one Elite page."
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
    "desc": "HWID helper with its own page and checkout.",
    "name": "HWID Spoofer",
    "kind": "utility",
    "category": "Hardware ID utility",
    "badge": "PC",
    "features": [
      "HWID profile tools",
      "ID checks",
      "PC checklist",
      "Separate checkout page"
    ],
    "more": 0,
    "images": [
      {
        "caption": "Training bay",
        "alt": "Overwatch 2 practice range preview",
        "captionDesc": "Training map shot — easy to see the HUD.",
        "src": "/images/blog/icy-hangar-training-bay-hud.webp"
      },
      {
        "caption": "Havana",
        "alt": "Overwatch 2 payload maps preview",
        "captionDesc": "Havana night shot for map lighting.",
        "src": "/images/blog/havana-night-payload-showdown.webp"
      }
    ],
    "overview": {
      "title": "Hardware ID utility",
      "paragraphs": [
        "HWID helper with its own page and checkout."
      ]
    },
    "acquisition": {
      "title": "How to get HWID Spoofer",
      "steps": [
        {
          "num": "01",
          "title": "Read the page",
          "desc": "Check the product name and what the photos show."
        },
        {
          "num": "02",
          "title": "Buy",
          "desc": "Click Buy now on this same page."
        }
      ]
    },
    "fullFeatures": [
      "Hardware ID utility"
    ],
    "goodToKnow": "This tool has its own page — not mixed with Elite.",
    "limitations": "Read the seller page for the latest specs.",
    "systemRequirements": [
      {
        "icon": "reqWindows",
        "text": "PC requirements are on the linked seller page."
      }
    ],
    "body": [
      {
        "type": "h2",
        "text": "Hardware ID utility"
      },
      {
        "type": "p",
        "text": "HWID helper with its own page and checkout."
      }
    ],
    "relatedBlogSlugs": [
      "overwatch-2-hacks-complete-product-comparison",
      "overwatch-2-hacks-windows-pc-product-comparison",
      "where-to-buy-overwatch-2-hacks-for-pc"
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

export const productHub = {path: PRODUCT_BASE,title:'Overwatch 2 products',subtitle:'Aimbot, ESP, configuration on Elite — plus HWID Spoofer',description:'Four catalog cards in a 2×2 grid. Three map to Elite menu photos; HWID Spoofer has its own page.',buyUrl:checkoutPath('ow2')};
