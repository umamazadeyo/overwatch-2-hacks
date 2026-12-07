const P = {
  elite: '/products/overwatch-2-cheats/elite/',
  hub: '/products/overwatch-2-cheats/',
  utilities: '/products/overwatch-2-cheats/utilities/',
  hwid: '/products/overwatch-2-cheats/hwid-spoofer/',
  ugc: '/products/overwatch-2-cheats/ugc/',
  skin: '/products/overwatch-2-cheats/unlock-all/',
};

const p = (text) => ({ type: 'p', text });
const h2 = (text) => ({ type: 'h2', text });

const sharedClosing = (slug, links) => [
  h2('Commercial next step on this site'),
  p(
    `Product research on overwatch2hacks.com should end on a named detail page. Open the [software catalog](${P.hub}), drill into [Elite PC software](${P.elite}) when combat menus matter, and open [utilities](${P.utilities}) when you need HWID, UGC or Skin Changer instead. Checkout always follows the product name you verified in the gallery or feature list.`,
  ),
  p(
    `Continue reading ${links} while your shortlist is fresh. Each guide uses the same catalog facts with a different comparison angle so you can confirm your choice without inventing features that are not listed on the product pages.`,
  ),
  p(
    `When you are ready to obtain software, return to the detail page for ${slug === 'utility' ? 'that utility' : 'Elite'}, scroll the proof images one last time, and use Buy now on that same URL so the seller flow matches the listing you evaluated.`,
  ),
];

export const expansionsB = {
  'best-overwatch-2-hacks-comparing-options': [
    h2('Compare access workflows'),
    p(
      `Acquisition copy on Elite and utilities follows the same two-step story: review the listing, then open checkout from Buy now. That workflow keeps overwatch 2 hacks comparisons grounded in what the site actually publishes instead of rumoured feature lists from elsewhere.`,
    ),
    ...sharedClosing('elite', '[the complete product comparison](/blog/overwatch-2-hacks-complete-product-comparison/) and [OW2 product options](/blog/ow2-hacks-exploring-product-options/)'),
  ],
  'where-to-buy-overwatch-2-hacks-for-pc': [
    h2('Physical PC setup vs product choice'),
    p(
      `Buying on PC does not change which listing you need. Windows compatibility notes live on the seller card linked from each product page. Elite still covers aim and ESP menus; utilities still cover their standalone jobs. Purchase location is always the on-site detail route first.`,
    ),
    ...sharedClosing('elite', '[Windows PC product comparison](/blog/overwatch-2-hacks-windows-pc-product-comparison/) and [finding the right product](/blog/overwatch-2-cheats-finding-right-product/)'),
  ],
  'overwatch-2-cheats-choosing-right-features': [
    h2('Feature proof discipline'),
    p(
      `If a feature is not in the Elite bullets or utility bullets on this site, do not assume it ships. Choosing features means choosing listed items such as smoothing, ESP boxes, hardware ID profile tools or cosmetic selection—each tied to a product page you can open right now.`,
    ),
    ...sharedClosing('elite', '[cheat software feature comparison](/blog/overwatch-2-cheat-software-comparing-features/) and [features and product options](/blog/overwatch-2-hacks-features-product-options/)'),
  ],
  'overwatch-2-aimbot-comparing-options': [
    h2('Aimbot purchase alignment'),
    p(
      `After you compare aim screenshots, purchase only from [Elite](${P.elite}). Aimbot comparisons that end on utility pages misalign product names with checkout. Keep aim shopping on the gameplay software card whose gallery includes the aim panel.`,
    ),
    ...sharedClosing('elite', '[aimbot and ESP combinations](/blog/overwatch-2-aimbot-esp-right-combination/) and [best hacks comparison](/blog/best-overwatch-2-hacks-comparing-options/)'),
  ],
  'overwatch-2-esp-exploring-features': [
    h2('ESP purchase alignment'),
    p(
      `ESP exploration should conclude on the Elite visuals screenshot. Utilities do not publish ESP menus. When your cart needs visuals plus cosmetics, plan [Elite](${P.elite}) and [Skin Changer](${P.skin}) as separate intentional purchases.`,
    ),
    ...sharedClosing('elite', '[wallhack feature options](/blog/overwatch-2-wallhack-product-features/) and [competitive cheats comparison](/blog/best-overwatch-2-cheats-competitive-players/)'),
  ],
  'overwatch-2-wallhack-product-features': [
    h2('Purchase wall visibility features on Elite'),
    p(
      `Boxes and skeletons on the visuals menu are the product-backed answer for wall visibility comparisons on this domain. Checkout for those elements belongs to [Elite](${P.elite}), not to cosmetic or account utilities.`,
    ),
    ...sharedClosing('elite', '[ESP feature exploration](/blog/overwatch-2-esp-exploring-features/) and [complete hacks comparison](/blog/overwatch-2-hacks-complete-product-comparison/)'),
  ],
  'best-overwatch-2-cheats-competitive-players': [
    h2('Convert research into a competitive cart'),
    p(
      `Ranked shoppers often finalize Elite first because dual aim keys, smoothing, ESP hero names and ultimate charge address in-match decisions directly. Add utilities only when the utility bullets solve a separate account or hardware need.`,
    ),
    ...sharedClosing('elite', '[Windows PC comparison](/blog/overwatch-2-hacks-windows-pc-product-comparison/) and [where to buy for PC](/blog/where-to-buy-overwatch-2-hacks-for-pc/)'),
  ],
  'overwatch-2-hacks-windows-pc-product-comparison': [
    h2('Finalize PC lineup'),
    p(
      `Your PC lineup might be Elite alone or Elite plus one utility. Write the lineup, open each detail page from the [catalog](${P.hub}), and complete checkout per page so Windows shopping stays traceable.`,
    ),
    ...sharedClosing('elite', '[OW2 PC tools comparison](/blog/ow2-cheats-pc-comparing-tools/) and [buying guide for PC](/blog/where-to-buy-overwatch-2-hacks-for-pc/)'),
  ],
  'overwatch-2-aimbot-esp-right-combination': [
    h2('Buy once both tabs pass review'),
    p(
      `Combinations fail when shoppers buy after reviewing only one screenshot. Require both aim and visuals captures to pass before you select access on [Elite](${P.elite}). Add miscellaneous review when combinations include saved profiles.`,
    ),
    ...sharedClosing('elite', '[choosing cheat features](/blog/overwatch-2-cheats-choosing-right-features/) and [software feature comparison](/blog/overwatch-2-cheat-software-comparing-features/)'),
  ],
  'overwatch-2-cheat-software-comparing-features': [
    h2('Software cart clarity'),
    p(
      `Software comparison tables should translate directly into cart lines: one line for Elite software, optional separate lines for utilities. Mixing lines on one checkout page without reading detail pages creates feature confusion this catalog avoids by design.`,
    ),
    ...sharedClosing('elite', '[complete product comparison](/blog/overwatch-2-hacks-complete-product-comparison/) and [OW2 hacks feature exploration](/blog/overwatch-2-hacks-features-product-options/)'),
  ],
  'ow2-hacks-exploring-product-options': [
    h2('From options to order'),
    p(
      `Exploration ends when you can name the exact product cards you will open. OW2 hacks shoppers who can name Elite, HWID, UGC or Skin Changer move faster through checkout with fewer wrong-page clicks.`,
    ),
    ...sharedClosing('elite', '[best hacks comparing options](/blog/best-overwatch-2-hacks-comparing-options/) and [complete comparison](/blog/overwatch-2-hacks-complete-product-comparison/)'),
  ],
  'ow2-cheats-pc-comparing-tools': [
    h2('Tool checkout recap'),
    p(
      `Each PC tool uses its own detail and checkout path. Combat tools need Elite. Supporting tools need their utility URLs from [utilities](${P.utilities}). Compare tools here, then buy them one URL at a time.`,
    ),
    ...sharedClosing('utility', '[Windows PC product comparison](/blog/overwatch-2-hacks-windows-pc-product-comparison/) and [catalog exploration](/blog/ow2-hacks-exploring-product-options/)'),
  ],
  'overwatch-2-hacks-complete-product-comparison': [
    h2('From table to purchase'),
    p(
      `This master comparison is transactional when you use it as a gate before checkout. Click each row you marked yes, verify screenshots, and only then select access from that row’s detail page.`,
    ),
    ...sharedClosing('elite', '[best hacks comparison](/blog/best-overwatch-2-hacks-comparing-options/) and [finding the right product](/blog/overwatch-2-cheats-finding-right-product/)'),
  ],
  'overwatch-2-cheats-finding-right-product': [
    h2('Right product means right URL'),
    p(
      `The right product is the one whose URL you can explain in one sentence. Elite for combat menus, HWID for hardware ID utility, UGC for account support, Skin Changer for cosmetics—each sentence should match a live route on this site.`,
    ),
    ...sharedClosing('elite', '[where to buy](/blog/where-to-buy-overwatch-2-hacks-for-pc/) and [feature exploration](/blog/overwatch-2-hacks-features-product-options/)'),
  ],
  'overwatch-2-hacks-features-product-options': [
    h2('Features lead to named products'),
    p(
      `Every feature group discussed here maps to a product card you can open now. Combat features map to Elite. Utility features map to their utility pages. Feature exploration becomes transactional when you click those cards and continue to checkout.`,
    ),
    ...sharedClosing('elite', '[choosing features](/blog/overwatch-2-cheats-choosing-right-features/) and [complete comparison](/blog/overwatch-2-hacks-complete-product-comparison/)'),
  ],
};

export function applyExpansionsB(post) {
  const extra = expansionsB[post.slug];
  if (!extra) return post;
  return { ...post, body: [...post.body, ...extra] };
}