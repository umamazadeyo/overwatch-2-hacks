/**
 * Generates src/data/blog/posts.ts — run: node scripts/generate-blog-posts.mjs
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '../src/data/blog/posts.ts');

const P = {
  elite: '/products/overwatch-2-cheats/elite/',
  hub: '/products/overwatch-2-cheats/',
  utilities: '/products/overwatch-2-cheats/utilities/',
  hwid: '/products/overwatch-2-cheats/hwid-spoofer/',
  ugc: '/products/overwatch-2-cheats/ugc/',
  skin: '/products/overwatch-2-cheats/unlock-all/',
};

function p(text) {
  return { type: 'p', text };
}
function h2(text) {
  return { type: 'h2', text };
}
function h3(text) {
  return { type: 'h3', text };
}
function ul(items) {
  return { type: 'ul', items };
}
function table(headers, rows) {
  return { type: 'table', headers, rows };
}
function cta(title, text, href) {
  return { type: 'cta', title, text, href };
}

const posts = [
  {
    slug: 'best-overwatch-2-hacks-comparing-options',
    seoTitle: 'Best Overwatch 2 Hacks — Compare PC Options',
    title: 'Best Overwatch 2 Hacks: Comparing Available Options',
    desc: 'Compare Overwatch 2 hacks on this site: Elite PC software with aim and ESP menus plus standalone utilities before you open checkout.',
    tag: 'Product comparison',
    image: '/images/blog/overwatch2.webp',
    imageAlt: 'Overwatch 2 gameplay scene used in product comparison guides',
    date: 'Dec 7, 2026',
    readTime: '6 min read',
    featured: true,
    body: [
      h2('What this catalog compares'),
      p(
        'Shoppers searching for overwatch 2 hacks usually need two decisions at once: whether they want gameplay software with menu screenshots, or a standalone utility with its own listing. The [Overwatch 2 software catalog](%HUB%) groups those paths so you can compare without mixing checkout destinations.',
      ),
      p(
        'The Elite card is the core PC software entry. Its gallery shows separate aim, visual and miscellaneous panels, which is the fastest way to see how aimbot and ESP controls are organized before you select access. Utilities such as the hardware ID tool, UGC account support and the cosmetic skin changer each have dedicated pages linked from the utilities hub.',
      ),
      h2('Gameplay software vs utilities'),
      table(
        ['Listing', 'Best for', 'What to open first'],
        [
          [`[Elite PC software](${P.elite})`, 'Aimbot and ESP menu review', 'Aim and visuals screenshots'],
          [`[Utilities hub](${P.utilities})`, 'Standalone tools', 'Individual utility cards'],
          [`[HWID Spoofer](${P.hwid})`, 'Hardware ID utility', 'Feature list and checkout'],
          [`[UGC](${P.ugc})`, 'Account support utility', 'Workflow overview'],
          [`[Skin Changer](${P.skin})`, 'Cosmetic utility', 'Cosmetic selection details'],
        ],
      ),
      h3('Elite feature highlights'),
      ul([
        'Adjustable aim smoothness and field of view',
        'Primary and secondary aim keys',
        'Player boxes, skeletons and hero names',
        'Health, distance and ultimate charge readouts',
        'Save and load configurations from the miscellaneous panel',
      ]),
      h2('How to narrow your shortlist'),
      p(
        'Start on the Elite page when your purchase intent centers on combat overlays and aim controls. Scroll the gallery in order: aim panel, visuals panel, miscellaneous panel. Match each screenshot to the feature bullets on the listing so you know which controls ship with the PC software card.',
      ),
      p(
        'If you only need a utility, skip the gameplay gallery and open the [utilities index](%UTILITIES%). Confirm the product name on the destination page matches the card you chose. This avoids opening checkout for the wrong listing when you intended to compare utilities only.',
      ),
      h2('Cross-check with buyer guides'),
      p(
        'For a wider side-by-side view, read [Overwatch 2 Hacks: A Complete Product Comparison](/blog/overwatch-2-hacks-complete-product-comparison/) and [OW2 Hacks: Exploring Available Product Options](/blog/ow2-hacks-exploring-product-options/). Both articles walk the same catalog with different comparison tables so you can validate your shortlist from a second angle.',
      ),
      cta(
        'Open the Elite PC software gallery',
        'Review aim, ESP and miscellaneous screenshots, then continue to checkout from the product page when you are ready to select access.',
        P.elite,
      ),
      h2('Selection checklist'),
      ul([
        'Confirm you need gameplay software, a utility, or both',
        'Match gallery screenshots to the feature list on the Elite listing',
        'Open utility pages individually when the utilities hub card matches your goal',
        'Use internal guides to compare overlapping product names before checkout',
      ]),
      p(
        'When your shortlist contains only the Elite PC software, proceed from the [Overwatch 2 PC software page](%ELITE%). For mixed carts, compare utilities first, then return to Elite if you also want aim and visual menus in one gallery.',
      ),
    ],
  },
  {
    slug: 'where-to-buy-overwatch-2-hacks-for-pc',
    seoTitle: 'Where to Buy Overwatch 2 Hacks for PC',
    title: 'Where to Buy Overwatch 2 Hacks for PC',
    desc: 'Locate official Overwatch 2 hacks product pages on overwatch2hacks.com and open checkout from the listing that matches your PC software or utility choice.',
    tag: 'Buying guide',
    image: '/images/blog/overwatch3.webp',
    imageAlt: 'Overwatch 2 PC gameplay still from the storefront guides',
    date: 'Dec 6, 2026',
    readTime: '5 min read',
    body: [
      h2('Buy from the on-site product catalog'),
      p(
        'PC buyers should start on [overwatch2hacks.com](https://overwatch2hacks.com/) product routes, not third-party search results. The [software catalog](%HUB%) lists the Elite gameplay package and routes utilities to their own detail pages with separate checkout buttons.',
      ),
      p(
        'Each product page follows the same acquisition flow: review the listing, confirm the product name, then use Buy now to reach checkout. Access options appear on the seller flow linked from the site; the on-site pages focus on screenshots, feature bullets and requirements text.',
      ),
      h2('Primary purchase paths'),
      table(
        ['Goal', 'Product page', 'Checkout entry'],
        [
          ['Gameplay aim and ESP menus', `[Elite](${P.elite})`, 'Buy now on Elite detail'],
          ['Hardware ID utility', `[HWID Spoofer](${P.hwid})`, 'Dedicated utility checkout'],
          ['Account support utility', `[UGC](${P.ugc})`, 'Utility listing checkout'],
          ['Cosmetic utility', `[Skin Changer](${P.skin})`, 'Standalone cosmetic access'],
        ],
      ),
      h2('Windows PC listing details'),
      p(
        'The Elite listing describes aim smoothness, dual aim keys, ESP boxes and skeletons, hero names, health and distance values, ultimate charge display, and configuration save/load tools. Those items map directly to the aim, visuals and miscellaneous screenshots in the gallery.',
      ),
      p(
        'System requirements on each page point you to the linked seller listing for full PC compatibility notes. Read that block before checkout so your Windows build matches the stated requirements on the external product card.',
      ),
      h3('Utilities checkout'),
      p(
        'Utilities never share the Elite gameplay checkout. The [utilities hub](%UTILITIES%) explains that hardware ID, account support and cosmetic tools are standalone listings. Pick the card title you need, open **View details**, and purchase from that page alone.',
      ),
      cta(
        'Start on the software catalog',
        'Browse Elite and utilities from one hub, then open the detail page that matches the product name you intend to buy.',
        P.hub,
      ),
      h2('Related buying comparisons'),
      p(
        'Pair this guide with [Overwatch 2 Hacks for Windows PC: Product Comparison](/blog/overwatch-2-hacks-windows-pc-product-comparison/) when you want a feature matrix before checkout. For utility-only carts, [Overwatch 2 Cheats: Finding the Right Product for Your Needs](/blog/overwatch-2-cheats-finding-right-product/) lists decision cues tied to each listing.',
      ),
      h2('After you choose a page'),
      ul([
        'Verify the hero title on the detail page matches the card you clicked',
        'Review gallery screenshots for aim, ESP or utility-specific bullets',
        'Follow Buy now from that same page to keep product and checkout aligned',
        'Keep support questions on the site support channel with the product name',
      ]),
    ],
  },
];

// Fix template placeholders in first posts
function fixPaths(post) {
  const map = {
    '%HUB%': P.hub,
    '%ELITE%': P.elite,
    '%UTILITIES%': P.utilities,
  };
  function rep(s) {
    let o = s;
    for (const [k, v] of Object.entries(map)) o = o.split(k).join(v);
    return o;
  }
  return {
    ...post,
    body: post.body.map((b) => {
      if (b.type === 'p' || b.type === 'h2' || b.type === 'h3') return { ...b, text: rep(b.text) };
      if (b.type === 'ul') return { ...b, items: b.items.map(rep) };
      if (b.type === 'table')
        return { ...b, rows: b.rows.map((row) => row.map((c) => rep(c))) };
      if (b.type === 'cta') return { ...b, text: rep(b.text) };
      return b;
    }),
  };
}

// Remaining 13 articles appended in second part — imported from data file
import { extraPosts } from './blog-articles-extra.mjs';
import { applyExpansions } from './blog-expansions.mjs';
import { applyExpansionsB } from './blog-expansions-b.mjs';
import { padToMinWords } from './blog-pad-words.mjs';

const allPosts = [...posts, ...extraPosts]
  .map(fixPaths)
  .map(applyExpansions)
  .map(applyExpansionsB)
  .map((post) => padToMinWords(post, 820))
  .map((post) => ({
    ...post,
    readTime: '7 min read',
  }));

const file = `import type { BlogPostFull } from './types';
export const blogPosts: BlogPostFull[] = ${JSON.stringify(allPosts, null, 2)};
`;

writeFileSync(OUT, file, 'utf8');
console.log(`Wrote ${allPosts.length} posts to ${OUT}`);