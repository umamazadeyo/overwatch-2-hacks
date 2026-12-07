export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

export const forumCategories = [{name:'Product questions',tone:'blue',icon:'navBlog'},{name:'Gallery',tone:'green',icon:'eye'}] as const;
export const forumPosts: ForumPost[] = [
  {
    "slug": "discussion-aimbot-menu",
    "title": "Where is the aim panel shown?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Compare the menu with the courtyard image. The gold sight provides a reference for how much of the scene is occupied by the weapon.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The product gallery includes a dedicated aim panel. Open the screenshot at full size to read the controls together. The gameplay stills show a different view: the sight, reticle and HUD that occupy the screen during a match."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 aimbot menu preview",
    "sourcePath": "/blog/aimbot-menu/"
  },
  {
    "slug": "discussion-player-esp-gallery",
    "title": "Which preview shows the visuals menu?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Look at the night scene on Havana and then the bright training bay. Their lighting makes them useful reference points when comparing visual examples.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "Start with the visuals tab when comparing the PC software. Its screenshot shows the interface, while the scene previews provide context for reading the HUD against different backgrounds."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 ESP gallery",
    "sourcePath": "/blog/player-esp-gallery/"
  },
  {
    "slug": "discussion-pc-product-comparison",
    "title": "Which catalog card opens the PC software?",
    "category": "Product questions",
    "categoryTone": "blue",
    "excerpt": "For the gameplay software, start with its gallery. For a standalone utility, check the product name on the destination page before selecting access.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The software listing groups aim and visual previews together. The utilities have their own cards and checkout destinations. Choose View details to read about a single item before opening checkout."
    ],
    "comments": [],
    "sourceTitle": "Choosing an OW2 PC product",
    "sourcePath": "/blog/pc-product-comparison/"
  },
  {
    "slug": "discussion-havana-payload-preview",
    "title": "Which map appears in the night screenshot?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Compare it with the practice-range image for a second lighting reference. Both are gameplay stills in the catalog rather than screenshots of the settings menu.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The Havana image presents a nighttime payload scene. Use it to examine the contrast between illuminated scenery and the darker parts of the street."
    ],
    "comments": [],
    "sourceTitle": "Havana payload screenshot review",
    "sourcePath": "/blog/havana-payload-preview/"
  }
];
export function getForumPost(slug: string) { return forumPosts.find(post => post.slug === slug); }
