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
    "title": "Where is the aim menu photo?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Open Elite and look at the aim tab. You will see smoothness, FOV, and two aim keys before you buy.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The aim guide sends you to Elite. Check the aim photo and the courtyard fight shot so you know how the sight looks in a real match."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 Aimbot: Comparing Available Options",
    "sourcePath": "/blog/overwatch-2-aimbot-comparing-options/"
  },
  {
    "slug": "discussion-esp-features",
    "title": "Where do I see ESP boxes?",
    "category": "Gallery",
    "categoryTone": "green",
    "excerpt": "Boxes, skeletons, and hero names are on the Elite visuals tab photo in the ESP guide.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "ESP for OW2 on this site is on the visuals tab in the Elite gallery. Health, distance, and ult charge are on that same photo."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 ESP: Exploring Available Features",
    "sourcePath": "/blog/overwatch-2-esp-exploring-features/"
  },
  {
    "slug": "discussion-complete-comparison",
    "title": "Is there one list for every product?",
    "category": "Product questions",
    "categoryTone": "blue",
    "excerpt": "The full comparison post lists Elite and every utility with a link to each page.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "Use the complete comparison article when you want Elite, HWID Spoofer, UGC, and Skin Changer in one table before you open checkout."
    ],
    "comments": [],
    "sourceTitle": "Overwatch 2 Hacks: A Complete Product Comparison",
    "sourcePath": "/blog/overwatch-2-hacks-complete-product-comparison/"
  },
  {
    "slug": "discussion-buy-pc-hacks",
    "title": "Where do I click Buy on PC?",
    "category": "Product questions",
    "categoryTone": "blue",
    "excerpt": "Buy from the Elite or utility page on this site so the name matches checkout.",
    "author": "Editorial team",
    "age": "Dec 7, 2026",
    "commentsCount": 0,
    "upvotes": 0,
    "body": [
      "The where-to-buy guide says fight software checks out on Elite. Each utility has its own Buy now button on its page."
    ],
    "comments": [],
    "sourceTitle": "Where to Buy Overwatch 2 Hacks for PC",
    "sourcePath": "/blog/where-to-buy-overwatch-2-hacks-for-pc/"
  }
];
export function getForumPost(slug: string) { return forumPosts.find(post => post.slug === slug); }