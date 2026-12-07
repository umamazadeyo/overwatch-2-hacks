import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
export const en: Translations = {
  "site": {
    "name": "Overwatch 2 Hacks",
    "domain": "overwatch2hacks.com",
    "title": "Overwatch 2 Hacks for PC | Aimbot & ESP",
    "description": "Browse Overwatch 2 software for PC, explore product screenshots, and compare aim and visual settings.",
    "discord": "https://discord.com/invite/Vu85F8auQS"
  },
  "nav": [
    {
      "href": "/",
      "label": "Home"
    },
    {
      "href": "/products/overwatch-2-cheats/",
      "label": "Products"
    },
    {
      "href": "/blog/",
      "label": "Blog"
    },
    {
      "href": "/forum/",
      "label": "Forum"
    },
    {
      "href": "/faq/",
      "label": "FAQ"
    },
    {
      "href": "/support/",
      "label": "Support"
    }
  ],
  "hero": {
    "status": "PC product gallery",
    "eyebrow": "Overwatch 2 on PC",
    "titleLine1": "Overwatch 2",
    "titleLine2": "Overwatch 2 Hacks for PC",
    "subtitle": "Compare Overwatch 2 cheat software for PC. Explore the aimbot and player ESP screenshots, then open the product details for a closer look.",
    "ctaPrimary": "View products",
    "ctaDiscord": "Join Discord",
    "modesLabel": "Game modes",
    "modes": [
      "Quick Play",
      "Competitive",
      "Arcade",
      "Custom Games"
    ],
    "metrics": [
      {
        "label": "Platform",
        "strong": "PC"
      },
      {
        "label": "Game",
        "strong": "OW2"
      },
      {
        "label": "Preview",
        "strong": "Gallery"
      },
      {
        "label": "Support",
        "strong": "Discord"
      }
    ]
  },
  "features": {
    "eyebrow": "Features",
    "title": "Overwatch 2 software features",
    "subtitle": "Explore the aim controls, hero information and world visuals shown in the PC software.",
    "items": [
      {
        "title": "Aimbot",
        "subtitle": "Aim controls for PC",
        "desc": "Set how aiming starts, how far it reaches, and which part of a hero the software targets.",
        "tags": [
          "Aim keys",
          "Smoothness",
          "Field of view"
        ],
        "bullets": [
          "Primary and secondary aim keys",
          "Smoothness adjustment",
          "Field-of-view slider",
          "Target bone selection",
          "Crosshair-based priority"
        ],
        "bento": "sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1"
      },
      {
        "title": "Player ESP",
        "subtitle": "Hero outlines and labels",
        "desc": "Choose which visual elements appear around players.",
        "tags": [
          "Player ESP",
          "Boxes",
          "Skeleton"
        ],
        "bullets": [
          "Corner box style",
          "Skeleton display",
          "Hero name labels"
        ],
        "bento": "sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-2"
      },
      {
        "title": "Hero status",
        "subtitle": "Health and ultimate charge",
        "desc": "The visuals panel groups hero information alongside outline controls.",
        "tags": [
          "Health",
          "Ult charge",
          "Distance"
        ],
        "bullets": [
          "Health bar placement",
          "Ultimate charge indicator",
          "Distance readout"
        ],
        "bento": "sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-3"
      },
      {
        "title": "Aim priority",
        "subtitle": "Target selection",
        "desc": "The aim panel separates target choice from activation keys.",
        "tags": [
          "Target bone",
          "Priority"
        ],
        "bullets": [
          "Bone selection",
          "Crosshair priority",
          "Visible check"
        ],
        "bento": "sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-3"
      },
      {
        "title": "World visuals",
        "subtitle": "Objects and off-screen markers",
        "desc": "World settings give health packs and ability objects their own controls.",
        "tags": [
          "Health packs",
          "Abilities",
          "Arrows"
        ],
        "bullets": [
          "Health pack markers",
          "Ability ESP for shields and walls",
          "Mine markers in the ability layer",
          "Off-screen arrows"
        ],
        "bento": "sm:col-span-2 lg:col-span-8 lg:row-span-2 lg:col-start-1 lg:row-start-4"
      },
      {
        "title": "Field of view",
        "subtitle": "Aim area and preview",
        "desc": "Adjust the aim area independently of smoothness.",
        "tags": [
          "Aim area",
          "FOV preview"
        ],
        "bullets": [
          "FOV angle slider",
          "Draw FOV toggle",
          "Smoothness slider"
        ],
        "bento": "sm:col-span-2 lg:col-span-4 lg:row-span-2 lg:col-start-9 lg:row-start-4"
      },
      {
        "title": "Aim activation",
        "subtitle": "Two key bindings",
        "desc": "The screenshot shows separate bindings for primary and secondary activation.",
        "tags": [
          "Mouse",
          "Keyboard"
        ],
        "bullets": [
          "Primary aim key shown on RMB",
          "Secondary key shown on Alt",
          "Aimbot activation toggle"
        ],
        "bento": "sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-6"
      },
      {
        "title": "Configuration",
        "subtitle": "Save and reload settings",
        "desc": "Manage the menu and saved settings from the miscellaneous tab.",
        "tags": [
          "Profiles",
          "Menu key"
        ],
        "bullets": [
          "Save / Load Config control",
          "Menu key selection",
          "Hotkeys toggle"
        ],
        "bento": "sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-6"
      },
      {
        "title": "Prediction",
        "subtitle": "Aim behavior",
        "desc": "Prediction and visibility have separate switches in the aim panel.",
        "tags": [
          "Prediction",
          "Visibility"
        ],
        "bullets": [
          "Prediction toggle",
          "Visibility check",
          "Draw FOV option"
        ],
        "bento": "sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-2"
      }
    ]
  },
  "whyUs": {
    "eyebrow": "Why us",
    "title": "What’s inside the software?",
    "subtitle": "Compare the controls in the PC software with the standalone utility listings.",
    "usLabel": "OW2 software",
    "otherLabel": "Utilities",
    "rows": [
      {
        "title": "Aimbot",
        "desc": "Set how aiming starts, how far it reaches, and which part of a hero the software targets."
      },
      {
        "title": "Player ESP",
        "desc": "Choose which visual elements appear around players."
      },
      {
        "title": "Hero status",
        "desc": "The visuals panel groups hero information alongside outline controls."
      },
      {
        "title": "Aim priority",
        "desc": "The aim panel separates target choice from activation keys."
      },
      {
        "title": "World visuals",
        "desc": "World settings give health packs and ability objects their own controls."
      },
      {
        "title": "Field of view",
        "desc": "Adjust the aim area independently of smoothness."
      }
    ],
    "metrics": [
      {
        "value": "PC",
        "title": "Platform",
        "desc": "Windows PC software listings."
      },
      {
        "value": "OW2",
        "title": "Game",
        "desc": "Overwatch 2 product previews."
      },
      {
        "value": "FAQ",
        "title": "Questions",
        "desc": "Answers about software and checkout."
      }
    ]
  },
  "setup": {
    "eyebrow": "Setup guide",
    "titleLead": "Choose your PC product in",
    "titleHighlight": "three steps",
    "intro": "Review the screenshots and product details before continuing to checkout.",
    "ctaPrimary": "View products",
    "ctaSecondary": "Setup FAQ",
    "ctaPrimaryHref": "/products/overwatch-2-cheats/",
    "ctaSecondaryHref": "/faq/",
    "steps": [
      {
        "step": "Step 1",
        "title": "Browse the catalog",
        "desc": "Compare the gameplay software with the standalone utilities."
      },
      {
        "step": "Step 2",
        "title": "Review the listing",
        "desc": "Open View details for the gallery and product description."
      },
      {
        "step": "Step 3",
        "title": "Choose access",
        "desc": "Select an access option and continue to the seller."
      }
    ]
  },
  "compatibility": {
    "eyebrow": "Platform support",
    "title": "Overwatch 2 for PC",
    "subtitle": "Product and support resources",
    "items": [
      "PC software",
      "Product gallery",
      "Access options",
      "Discord support"
    ]
  },
  "cheats": {
    "eyebrow": "Software",
    "title": "Overwatch 2 PC Software",
    "subtitle": "Compare the Overwatch 2 aimbot, ESP and miscellaneous menu screenshots in one gallery.",
    "viewAll": "View Elite details",
    "explore": "Explore",
    "items": [
      {
        "badge": "PC",
        "tier": "Gameplay software",
        "name": "Elite",
        "title": "Overwatch 2 PC Software",
        "desc": "Compare the Overwatch 2 aimbot, ESP and miscellaneous menu screenshots in one gallery.",
        "features": [
          "Aim settings",
          "Visual settings",
          "Miscellaneous settings"
        ],
        "more": 0,
        "href": "/products/overwatch-2-cheats/elite/",
        "variant": "limited"
      }
    ]
  },
  "products": {
    "eyebrow": "Products",
    "title": "Overwatch 2 cheat software and PC utilities",
    "subtitle": "Browse the software catalog and select a product to see its features and screenshots.",
    "viewAll": "View all products",
    "get": "Get",
    "explore": "Explore",
    "items": [
      {
        "title": "HWID Spoofer",
        "subtitle": "Hardware ID utility",
        "desc": "Review the standalone hardware ID utility and its dedicated checkout.",
        "category": "Hardware ID utility",
        "badge": "Utility",
        "features": [
          "Hardware ID utility",
          "Standalone listing"
        ],
        "href": "/products/overwatch-2-cheats/hwid-spoofer/",
        "more": 0
      },
      {
        "title": "UGC",
        "subtitle": "Account support utility",
        "desc": "Browse the UGC account support listing and its access option.",
        "category": "Account support utility",
        "badge": "Utility",
        "features": [
          "Account support utility",
          "Standalone listing"
        ],
        "href": "/products/overwatch-2-cheats/ugc/",
        "more": 0
      },
      {
        "title": "Skin Changer",
        "subtitle": "Cosmetic utility",
        "desc": "Explore the separate cosmetic utility and open its product listing.",
        "category": "Cosmetic utility",
        "badge": "Utility",
        "features": [
          "Cosmetic utility",
          "Standalone listing"
        ],
        "href": "/products/overwatch-2-cheats/unlock-all/",
        "more": 0
      }
    ]
  },
  "blog": {
    "eyebrow": "Blog",
    "title": "Overwatch 2 product guides",
    "subtitle": "Review PC software screenshots and compare catalog options.",
    "latestTitle": "Overwatch 2 software guides",
    "latestSubtitle": "Browse aim settings, visual previews and catalog comparisons.",
    "filterAll": "All articles",
    "sortLabel": "Sort by",
    "sortNewest": "Newest first",
    "sortOldest": "Oldest first",
    "sortShortRead": "Shortest read",
    "sortLongRead": "Longest read",
    "emptyFilter": "No articles match this filter.",
    "viewAll": "View all articles",
    "read": "Read",
    "items": [
      {
        "slug": "aimbot-menu",
        "title": "Overwatch 2 aimbot menu preview",
        "tag": "Aim settings",
        "image": "/images/blog/zadeyo-overwatch2-2-aimbot.webp",
        "desc": "The product gallery includes a dedicated aim panel.",
        "date": "Dec 7, 2026",
        "readTime": "3 min read"
      },
      {
        "slug": "player-esp-gallery",
        "title": "Overwatch 2 ESP gallery",
        "tag": "Visuals",
        "image": "/images/blog/zadeyo-overwatch2-1-visuals.webp",
        "desc": "Start with the visuals tab when comparing the PC software.",
        "date": "Dec 7, 2026",
        "readTime": "3 min read"
      },
      {
        "slug": "pc-product-comparison",
        "title": "Choosing an OW2 PC product",
        "tag": "Catalog",
        "image": "/images/blog/overwatch3.webp",
        "desc": "The software listing groups aim and visual previews together.",
        "date": "Dec 7, 2026",
        "readTime": "3 min read"
      },
      {
        "slug": "havana-payload-preview",
        "title": "Havana payload screenshot review",
        "tag": "Visuals",
        "image": "/images/blog/havana-night-payload-showdown.webp",
        "desc": "The Havana image presents a nighttime payload scene.",
        "date": "Dec 7, 2026",
        "readTime": "3 min read"
      }
    ]
  },
  "toolkit": {
    "eyebrow": "Software",
    "title": "Overwatch 2 product previews",
    "subtitle": "Explore the software gallery.",
    "items": [
      {
        "num": "1",
        "label": "Aim settings",
        "title": "Aimbot",
        "desc": "Examine the aim panel in the Overwatch 2 product gallery."
      },
      {
        "num": "2",
        "label": "Visual settings",
        "title": "Player ESP",
        "desc": "Inspect the visuals panel alongside the gameplay previews."
      },
      {
        "num": "3",
        "label": "Menu overview",
        "title": "Miscellaneous settings",
        "desc": "Find the separate miscellaneous tab in the software gallery."
      },
      {
        "num": "4",
        "label": "Practice range",
        "title": "Training bay",
        "desc": "Compare the HUD against the pale background of the training bay."
      },
      {
        "num": "5",
        "label": "Payload maps",
        "title": "Havana",
        "desc": "See the street lighting in the Havana payload screenshot."
      },
      {
        "num": "6",
        "label": "Sight picture",
        "title": "Courtyard",
        "desc": "Look through the gold sight in the courtyard image."
      }
    ]
  },
  "workflow": {
    "eyebrow": "How it works",
    "badge": "4 easy steps",
    "titleBefore": "From product preview to",
    "titleHighlight": "saved settings",
    "subtitle": "Choose the software, review its controls, and keep the settings you want to use again.",
    "ctaLabel": "View products",
    "ctaHref": "/products/overwatch-2-cheats/",
    "ctaSecondary": "Setup FAQ",
    "ctaSecondaryHref": "/faq/",
    "items": [
      {
        "num": "01",
        "phase": "Preview",
        "title": "Preview the software",
        "desc": "Browse screenshots of the aim, visual and miscellaneous menus."
      },
      {
        "num": "02",
        "phase": "Checkout",
        "title": "Choose access",
        "desc": "Open the product listing and select an access option."
      },
      {
        "num": "03",
        "phase": "Configuration",
        "title": "Set your controls",
        "desc": "Choose aim keys, hero labels and the visual layers you want."
      },
      {
        "num": "04",
        "phase": "Profile",
        "title": "Save your settings",
        "desc": "Use Save / Load Config in the miscellaneous tab to return to your configuration."
      }
    ],
    "titleAfter": ""
  },
  "fieldNotes": {
    "eyebrow": "Field notes",
    "title": "Overwatch 2 gallery notes",
    "items": [
      {
        "num": "1",
        "title": "Training bay",
        "desc": "Compare the HUD against the pale background of the training bay."
      },
      {
        "num": "2",
        "title": "Havana",
        "desc": "See the street lighting in the Havana payload screenshot."
      },
      {
        "num": "3",
        "title": "Courtyard",
        "desc": "Look through the gold sight in the courtyard image."
      }
    ]
  },
  "support": {
    "eyebrow": "Support",
    "title": "Overwatch 2 Hacks support",
    "subtitle": "Let us know how we can help.",
    "channels": [
      {
        "icon": "users",
        "title": "Chat before checkout",
        "desc": "Speak to our team about tiers and access.",
        "linkLabel": "Start checkout",
        "href": PRIMARY_CHECKOUT_PATH
      },
      {
        "icon": "navFaq",
        "title": "Read the FAQ",
        "desc": "Browse product and checkout questions.",
        "linkLabel": "View all FAQ",
        "href": "/faq/"
      },
      {
        "icon": "clock",
        "title": "Live operators",
        "desc": "Discord engineers on shift 24/7.",
        "linkLabel": "Open contact page",
        "href": "https://discord.com/invite/Vu85F8auQS"
      }
    ],
    "ticketTitle": "Include in your ticket",
    "ticketItems": [
      {
        "title": "Product",
        "desc": "Include the name on the listing."
      },
      {
        "title": "Platform",
        "desc": "Include your PC operating system."
      },
      {
        "title": "Question",
        "desc": "Describe the step where you need help."
      }
    ]
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "Straight answers before checkout.",
    "subtitle": "Product and checkout questions.",
    "items": [
      {
        "num": "1",
        "q": "Which listing includes the Overwatch 2 software?",
        "a": "The PC software card opens the product gallery. Hardware ID, UGC and cosmetic utilities have separate listings."
      },
      {
        "num": "2",
        "q": "Where can I preview the ESP menu?",
        "a": "Choose the visuals screenshot in the PC software gallery to inspect the menu."
      },
      {
        "num": "3",
        "q": "How do I contact product support?",
        "a": "Use the Discord card on the support page and include the product name with your question."
      },
      {
        "num": "4",
        "q": "Where do I choose access?",
        "a": "Open a product detail page, select an available access option and follow its checkout link."
      }
    ]
  },
  "footer": {
    "tagline": "Overwatch 2 software, gameplay galleries and product guides for PC.",
    "explore": "Explore",
    "exploreLinks": [
      {
        "href": "/",
        "label": "Feature overview",
        "ariaLabel": "Features",
        "scrollTarget": "features"
      },
      {
        "href": "/products/overwatch-2-cheats/elite/",
        "label": "Overwatch 2 PC software",
        "ariaLabel": "Elite cheats"
      },
      {
        "href": "/products/overwatch-2-cheats/",
        "label": "All products & utilities",
        "ariaLabel": "Products"
      },
      {
        "href": "/blog/",
        "label": "Browse product guides",
        "ariaLabel": "Blog"
      },
      {
        "href": "/faq/",
        "label": "Pre-purchase FAQ",
        "ariaLabel": "FAQ"
      }
    ],
    "support": "Support",
    "legal": "Legal",
    "privacy": "Privacy Policy",
    "terms": "Terms & Conditions",
    "about": "About"
  },
  "legalPages": {
    "about": {
      "title": "About Overwatch 2 Hacks",
      "description": "Overwatch 2 software, gameplay galleries and product guides for PC.",
      "sections": [
        {
          "heading": "Our catalog",
          "paragraphs": [
            "Overwatch 2 software, gameplay galleries and product guides for PC."
          ]
        },
        {
          "heading": "Product previews",
          "paragraphs": [
            "Compare the aim, visuals and miscellaneous menus in the gameplay software gallery."
          ]
        }
      ]
    },
    "privacy": {
      "title": "Privacy Policy",
      "description": "How this website uses contact information, analytics and cookies.",
      "sections": [
        {
          "heading": "Information we collect",
          "paragraphs": [
            "We may collect standard web analytics such as page views, device type, browser, and approximate region through Google Analytics when enabled. Checkout and license delivery happen on external checkout pages—we do not store payment card data on overwatch2hacks.com."
          ]
        },
        {
          "heading": "How we use data",
          "paragraphs": [
            "Analytics help us understand which guides and product pages are useful so we can improve content and fix broken links. Support tickets may retain the email address and message content you provide until the issue is resolved."
          ]
        },
        {
          "heading": "Cookies",
          "paragraphs": [
            "We use minimal cookies required for analytics. You can block cookies in your browser settings; core site content remains accessible without them."
          ]
        }
      ]
    },
    "terms": {
      "title": "Terms & Conditions",
      "description": "Terms for using the catalog and accessing third-party product listings.",
      "sections": [
        {
          "heading": "What you purchase",
          "paragraphs": [
            "Feature lists on each product page describe what is included at the time of purchase. Consult the linked listing for current specifications."
          ]
        },
        {
          "heading": "Checkout and delivery",
          "paragraphs": [
            "Payment and license delivery run on external checkout pages. overwatch2hacks.com does not process or store payment card numbers."
          ]
        },
        {
          "heading": "Refunds and purchases",
          "paragraphs": [
            "We may, at our discretion, offer a fix, replacement access, or partial/full refund when we confirm a fault on our side. We are not obligated to approve every request."
          ]
        },
        {
          "heading": "Changes",
          "paragraphs": [
            "We may update these terms. Continued use of the site after changes means you accept the revised terms."
          ]
        }
      ]
    },
    "support": {
      "title": "Overwatch 2 Hacks Support",
      "description": "Get support for loader, HWID, and checkout questions at overwatch2hacks.com."
    }
  },
  "ui": {
    "skipLink": "Skip to main content",
    "browseCheats": "Try Now",
    "browseCheatsMobile": "Start checkout",
    "homeAria": "Overwatch 2 Hacks home",
    "checkoutAria": "Start checkout",
    "discordAria": "Join Overwatch 2 Hacks on Discord",
    "menuOpen": "Open menu",
    "menuClose": "Close menu",
    "themeLight": "Switch to light mode",
    "themeDark": "Switch to dark mode"
  }
};
