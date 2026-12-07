import type { IconName } from '../components/icons/types';
import { PRODUCT_BASE } from '../config/site';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'scripts'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  /** Plain-text answer (used for FAQ structured data). */
  a: string;
  aHtml?: string;
  scopes?: string[];
}

const productsUrl = PRODUCT_BASE;
const eliteUrl = `${PRODUCT_BASE}elite/`;

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'available-overwatch-2-hacks',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'What Overwatch 2 hacks do you sell?',
    a: 'Elite is the main PC software with aim and ESP menus in the photo gallery. HWID Spoofer, UGC, and Skin Changer are separate tools with their own pages.',
    aHtml: `Elite is the main PC software with aim and ESP menus in the photo gallery. HWID Spoofer, UGC, and Skin Changer are separate tools with their own pages. Open <a href="${productsUrl}">Products</a> to see each one.`,
  },
  {
    id: 'overwatch-2-hacks-for-pc',
    topic: 'products',
    icon: 'faqPlatforms',
    q: 'Where do I find Overwatch 2 hacks for PC?',
    a: 'Everything on this site is for PC. Go to the product section and open the page you want.',
    aHtml: `Everything on this site is for PC. Go to the <a href="${productsUrl}">product section</a> and open the page you want.`,
  },
  {
    id: 'choosing-cheat-features',
    topic: 'products',
    icon: 'faqComparePlans',
    q: 'What should I look for when I pick features?',
    a: 'Open Elite and look at the aim tab and visuals tab photos. If you only need HWID, account help, or cosmetics, open that utility instead.',
    aHtml: `Open <a href="${eliteUrl}">Elite</a> and look at the aim tab and visuals tab photos. If you only need HWID, account help, or cosmetics, open that utility instead.`,
  },
  {
    id: 'aimbot-esp-product-features',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'Do you list aimbot and ESP on the product pages?',
    a: 'Yes. Elite shows both in the gallery. You will see smoothing, FOV, aim keys, boxes, skeletons, hero names, health, distance, and ult charge on the photos.',
    aHtml: `Yes. <a href="${eliteUrl}">Elite</a> shows both in the gallery. You will see smoothing, FOV, aim keys, boxes, skeletons, hero names, health, distance, and ult charge on the photos.`,
  },
  {
    id: 'which-overwatch-2-hacks',
    topic: 'products',
    icon: 'faqWhoElite',
    q: 'Which product should I pick?',
    a: 'Want aim and ESP menus? Pick Elite. Need only a helper tool? Pick HWID Spoofer, UGC, or Skin Changer from the catalog.',
    aHtml: `Want aim and ESP menus? Pick Elite. Need only a helper tool? Pick HWID Spoofer, UGC, or Skin Changer from the <a href="${productsUrl}">catalog</a>.`,
  },
  {
    id: 'windows-pc-compatibility',
    topic: 'setup',
    icon: 'compatWindows',
    q: 'Does this work on Windows PC?',
    a: 'Listings are for PC. Each product page links to seller notes. Read those before you buy.',
    aHtml: `Listings are for PC. Each <a href="${productsUrl}">product page</a> links to seller notes. Read those before you buy.`,
  },
  {
    id: 'choose-between-ow2-products',
    topic: 'products',
    icon: 'faqEspVsScripts',
    q: 'How do I choose between Elite and the utilities?',
    a: 'Elite is fight software with menu photos. Utilities are one job each. They checkout on different pages, so pick the page that matches what you need.',
    aHtml: `Elite is fight software with menu photos. Utilities are one job each. They checkout on different pages, so pick the <a href="${productsUrl}">page</a> that matches what you need.`,
  },
  {
    id: 'explore-product-collection',
    topic: 'products',
    icon: 'navFaq',
    q: 'Where is the full product list?',
    a: 'Open Products on this site. Every item has its own link and photos or short description.',
    aHtml: `Open <a href="${productsUrl}">Products</a> on this site. Every item has its own link and photos or short description.`,
  },
];

export function faqPlainAnswer(item: SiteFaqItem): string {
  return item.a;
}

export const getLandingFaqs = () => siteFaqs;
export const getAllFaqs = () => siteFaqs;
export const getProductFaqs = (_slug: string, kind: string) =>
  siteFaqs.filter((f) => (kind === 'tier' ? true : f.topic !== 'esp'));
export const getBlogFaqs = (tag: string, _slug: string) => {
  const espTags = new Set(['ESP', 'Aimbot', 'Visuals', 'Aim settings']);
  if (espTags.has(tag)) {
    return siteFaqs.filter((f) => f.topic === 'esp' || f.id === 'choosing-cheat-features');
  }
  return siteFaqs.filter((f) => f.topic === 'products' || f.topic === 'setup').slice(0, 4);
};
export const compareRows = [];
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Common product questions',
  subtitle: 'Short answers about PC products, aim, ESP, and the catalog.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = ['all', 'products', 'esp', 'setup'];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Quick answers here. Open the FAQ page for the full list.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}