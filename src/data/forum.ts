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
    "slug": "discussion-aimbot-comparison",
    "title": "Which page shows the aim panel?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Open the Elite gallery aim screenshot to compare smoothing, field of view and dual aim keys before checkout.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The aim comparison guide routes shoppers to the Elite PC software gallery. Use the aim settings capture alongside courtyard gameplay stills when you evaluate sight picture and menu layout together."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 Aimbot: Comparing Available Options",
    "sourcePath": "/blog/overwatch-2-aimbot-comparing-options/"
  },
  {
    "slug": "discussion-esp-features",
    "title": "Where are ESP boxes documented?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Player boxes, skeletons and hero names appear on the Elite visuals menu screenshot linked from the ESP feature guide.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "ESP features for Overwatch 2 on this site are shown on the visuals tab capture in the Elite product gallery, with health, distance and ultimate charge listed on the same product card."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 ESP: Exploring Available Features",
    "sourcePath": "/blog/overwatch-2-esp-exploring-features/"
  },
  {
    "slug": "discussion-complete-comparison",
    "title": "Is there one comparison for every product?",
    "category": "Product questions",
    "categoryTone": "blue",
    "excerpt": "The complete product comparison table lists Elite plus every utility with links to each detail page.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "Use the complete hacks comparison article when you want Elite, HWID Spoofer, UGC and Skin Changer in a single matrix before opening checkout."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 Hacks: A Complete Product Comparison",
    "sourcePath": "/blog/overwatch-2-hacks-complete-product-comparison/"
  },
  {
    "slug": "discussion-buy-pc-hacks",
    "title": "Which on-site pages handle PC checkout?",
    "category": "Product questions",
    "categoryTone": "blue",
    "excerpt": "Buy from Elite or utility detail pages on overwatch2hacks.com so product names match checkout.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The where to buy guide explains that gameplay software checkout lives on Elite while each utility keeps its own Buy now flow from the utilities hub."
    ],
    "comments": [],
    "sourceTitle": "Where to Buy Overwatch 2 Hacks for PC",
    "sourcePath": "/blog/where-to-buy-overwatch-2-hacks-for-pc/"
  }
];
export function getForumPost(slug: string) { return forumPosts.find(post => post.slug === slug); }