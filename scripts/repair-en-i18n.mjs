import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const postsRaw = readFileSync(join(root, 'src/data/blog/posts.ts'), 'utf8');
const marker = 'export const blogPosts: BlogPostFull[] = ';
const start = postsRaw.indexOf(marker) + marker.length;
const end = postsRaw.lastIndexOf('];');
const posts = JSON.parse(postsRaw.slice(start, end + 1));
const blogItems = posts.map(({ slug, title, tag, image, desc, date, readTime }) => ({
  slug,
  title,
  tag,
  image,
  desc,
  date,
  readTime,
}));

const middle = {
  features: {
    eyebrow: 'Features',
    title: 'Overwatch 2 software features',
    subtitle: 'Explore the aim controls, hero information and world visuals shown in the PC software.',
    items: [
      {
        title: 'Aimbot',
        subtitle: 'Smoothing, FOV and aim keys',
        desc: 'Review adjustable aim smoothness, field of view and dual aim keys in the aim settings screenshot on the Elite PC software listing.',
        tags: ['Aim keys', 'Smoothing', 'FOV'],
        bullets: [
          'Primary and secondary aim keys',
          'Bone selection and target priority in the menu capture',
        ],
        bento: 'sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:col-start-1 lg:row-start-1',
      },
      {
        title: 'Player ESP',
        subtitle: 'Boxes, skeletons and hero names',
        desc: 'Inspect player boxes, skeleton overlays, hero names, health, distance and ultimate charge on the visuals tab capture.',
        tags: ['ESP', 'Hero names', 'Health'],
        bullets: ['Player boxes and skeletons', 'Ultimate charge readout'],
        bento: 'lg:col-span-3 lg:col-start-7 lg:row-start-1',
      },
      {
        title: 'Configuration',
        subtitle: 'Save and load profiles',
        desc: 'Use the miscellaneous menu screenshot to review configuration save, load and menu hotkeys.',
        tags: ['Profiles', 'Menu keys'],
        bento: 'lg:col-span-3 lg:col-start-10 lg:row-start-1',
      },
      {
        title: 'Hero status',
        subtitle: 'Fight information on screen',
        desc: 'Compare health, distance and ultimate charge fields against the visuals panel layout before checkout.',
        tags: ['Health', 'Distance'],
        bento: 'lg:col-span-4 lg:col-start-7 lg:row-start-2',
      },
      {
        title: 'World visuals',
        subtitle: 'Gameplay gallery context',
        desc: 'Study Havana, training bay and courtyard stills alongside menu screenshots for lighting context.',
        tags: ['Gallery', 'Maps'],
        bento: 'lg:col-span-3 lg:col-start-11 lg:row-start-2',
      },
      {
        title: 'Field of view',
        subtitle: 'Aim panel tuning',
        desc: 'Match FOV controls in the aim screenshot with smoothing sliders when you compare duel setups.',
        tags: ['FOV', 'Aim panel'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-3',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why shoppers compare here',
    title: 'Catalog clarity before checkout',
    subtitle: 'Gallery-backed listings, separated utility checkout and product guides on one domain.',
    usLabel: 'This catalog',
    otherLabel: 'Typical listings',
    rows: [
      {
        title: 'Menu screenshots on Elite',
        desc: 'Aim, visuals and miscellaneous captures ship on the gameplay software product page.',
      },
      {
        title: 'Utilities with separate checkout',
        desc: 'Hardware ID, account support and cosmetic utilities keep their own product routes.',
      },
      {
        title: 'Product comparison guides',
        desc: 'Fifteen commercial articles compare every listing without mixing product names.',
      },
      {
        title: 'Discord listed on support',
        desc: 'Support copy points to Discord with the product name included in tickets.',
      },
    ],
    metrics: [
      { value: '1', title: 'Gameplay software card', desc: 'Elite PC software with aim and ESP galleries' },
      { value: '3', title: 'Utility listings', desc: 'HWID, UGC and Skin Changer detail pages' },
      { value: '15', title: 'Buyer guides', desc: 'Published comparison articles on the blog' },
    ],
  },
  setup: {
    eyebrow: 'Setup path',
    titleLead: 'From gallery review to',
    titleHighlight: 'checkout',
    intro: 'Review screenshots, confirm the product name, then open checkout from the same detail page.',
    ctaPrimary: 'View products',
    ctaSecondary: 'Read FAQ',
    ctaPrimaryHref: '/products/overwatch-2-cheats/',
    ctaSecondaryHref: '/faq/',
    steps: [
      { step: '01', title: 'Open the gallery', desc: 'Browse aim, visuals and miscellaneous captures on Elite.' },
      { step: '02', title: 'Pick a listing', desc: 'Choose Elite for combat software or a utility card for standalone tools.' },
      { step: '03', title: 'Continue to checkout', desc: 'Use Buy now on the product page you verified.' },
    ],
  },
  compatibility: {
    eyebrow: 'Platform',
    title: 'Built for Windows PC',
    subtitle: 'Listings show PC badges and link to seller requirements for full compatibility notes.',
    items: ['Windows PC', 'Overwatch 2', 'Software catalog', 'External checkout'],
  },
  cheats: {
    eyebrow: 'Software',
    title: 'Overwatch 2 PC software',
    subtitle: 'Compare the Elite gameplay listing.',
    viewAll: 'View catalog',
    explore: 'View details',
    items: [],
  },
  products: {
    eyebrow: 'Catalog',
    title: 'Overwatch 2 products and utilities',
    subtitle: 'Gameplay software and standalone utilities with separate checkout pages.',
    viewAll: 'View all products',
    get: 'Buy now',
    explore: 'View details',
    items: [],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Overwatch 2 product guides',
    subtitle: 'Compare PC software, utilities and checkout paths before you buy.',
    latestTitle: 'Overwatch 2 software guides',
    latestSubtitle: 'Commercial comparisons for aimbot, ESP and catalog shopping.',
    filterAll: 'All articles',
    sortLabel: 'Sort by',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortShortRead: 'Shortest read',
    sortLongRead: 'Longest read',
    emptyFilter: 'No articles match this filter.',
    viewAll: 'View all articles',
    read: 'Read',
    items: blogItems,
  },
};

const enPath = join(root, 'src/i18n/en.ts');
let en = readFileSync(enPath, 'utf8');
const featuresStart = en.indexOf('"features":');
const toolkitStart = en.indexOf('"toolkit":');
if (featuresStart < 0 || toolkitStart < 0) throw new Error('Could not locate features/toolkit in en.ts');

const before = en.slice(0, featuresStart);
const after = en.slice(toolkitStart);
const middleJson = Object.entries(middle)
  .map(([key, val]) => `  "${key}": ${JSON.stringify(val, null, 4).replace(/\n/g, '\n  ')}`)
  .join(',\n');

const repaired = `${before}${middleJson},\n${after}`;
writeFileSync(enPath, repaired, 'utf8');
console.log('Repaired en.ts with features, whyUs, setup, compatibility, cheats, products, blog');