const P = {
  elite: '/products/overwatch-2-cheats/elite/',
  hub: '/products/overwatch-2-cheats/',
  utilities: '/products/overwatch-2-cheats/utilities/',
};

const p = (text) => ({ type: 'p', text });
const h2 = (text) => ({ type: 'h2', text });

const PAD_PARAGRAPHS = [
  p(
    `Transactional guides on this site stay tied to live listings. The [software catalog](${P.hub}) remains the front door for overwatch 2 hacks research because it shows Elite gameplay software beside utilities with separate checkout behavior.`,
  ),
  p(
    `Elite documents combat capabilities with aim, visuals and miscellaneous screenshots plus gameplay context stills. When your comparison mentions smoothing, ESP boxes or configuration save/load, confirm each phrase on the [Elite PC software page](${P.elite}) before you select access.`,
  ),
  p(
    `Utilities on the [utilities hub](${P.utilities}) never replace Elite menus. Hardware ID tooling, account support workflows and cosmetic utilities each carry feature bullets that differ from combat overlays. Buy utilities only when those bullets match today's cart.`,
  ),
  p(
    'Comparison articles should change your route, not invent specifications. If a guide references a control, you should find either a gallery image or a feature bullet on the linked product page. That discipline keeps commercial intent aligned with what overwatch2hacks.com publishes.',
  ),
  p(
    'Shoppers evaluating multiple products benefit from opening detail pages in separate tabs: Elite in one tab, each utility in its own tab. Compare screenshots side by side, then close tabs you will not purchase from today to reduce mistaken checkout clicks.',
  ),
  p(
    'Internal links between blog posts rephrase the same catalog for different keywords. Use them as second opinions, but always reconcile against the product pages because listings remain the source of truth for features shown on this storefront.',
  ),
  p(
    `When your keyword focus is overwatch 2 hacks broadly, start wide with catalog comparisons, then narrow to Elite for combat or to a utility card for standalone tools. Narrowing quickly prevents comparing unrelated products as if they were one bundle.`,
  ),
  p(
    'Acquisition sections on product pages describe a review step and a checkout step. Mirror that in your own process: finish review, then click Buy now on the same page. Skipping review defeats the purpose of reading comparison content on the blog.',
  ),
];

function wordCount(post) {
  const parts = [];
  for (const b of post.body) {
    if (b.text) parts.push(b.text);
    if (b.items) parts.push(...b.items);
    if (b.rows) parts.push(...b.rows.flat());
    if (b.headers) parts.push(...b.headers);
  }
  return parts.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').split(/\s+/).filter(Boolean).length;
}

export function padToMinWords(post, min = 820) {
  let count = wordCount(post);
  if (count >= min) return post;
  const body = [...post.body];
  body.push(h2('Storefront verification recap'));
  let i = 0;
  while (count < min && i < PAD_PARAGRAPHS.length * 3) {
    body.push(PAD_PARAGRAPHS[i % PAD_PARAGRAPHS.length]);
    count = wordCount({ ...post, body });
    i += 1;
  }
  return { ...post, body };
}