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
    q: 'What are the available Overwatch 2 hacks?',
    a: 'Overwatch 2 hacks are available in different configurations, with features designed around different gameplay preferences. Explore the available products on our website to compare their features and select the option that matches your requirements.',
    aHtml: `Overwatch 2 hacks are available in different configurations, with features designed around different gameplay preferences. Explore the <a href="${productsUrl}">available products</a> on our website to compare their features and select the option that matches your requirements.`,
  },
  {
    id: 'overwatch-2-hacks-for-pc',
    topic: 'products',
    icon: 'faqPlatforms',
    q: 'Where can I find Overwatch 2 hacks for PC?',
    a: 'You can explore the available Overwatch 2 products directly through our website. Visit the product section to review the available options and their respective features.',
    aHtml: `You can explore the available Overwatch 2 products directly through our website. Visit the <a href="${productsUrl}">product section</a> to review the available options and their respective features.`,
  },
  {
    id: 'choosing-cheat-features',
    topic: 'products',
    icon: 'faqComparePlans',
    q: 'What features should I look for when choosing Overwatch 2 cheats?',
    a: 'Consider the features included in each product, their configuration options, compatibility, and how they align with your individual preferences. Reviewing the available product descriptions makes it easier to compare your options.',
    aHtml: `Consider the features included in each product, their configuration options, compatibility, and how they align with your individual preferences. Reviewing the <a href="${eliteUrl}">Elite PC software</a> and utility listings makes it easier to compare your options.`,
  },
  {
    id: 'aimbot-esp-product-features',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'Are Overwatch 2 aimbot and ESP available as product features?',
    a: 'Explore our product listings to see the available targeting and player-information features. Each product page provides details about its listed capabilities.',
    aHtml: `Explore our <a href="${eliteUrl}">product listings</a> to see the available targeting and player-information features. Each product page provides details about its listed capabilities, including aim and visual menu screenshots in the gallery.`,
  },
  {
    id: 'which-overwatch-2-hacks',
    topic: 'products',
    icon: 'faqWhoElite',
    q: 'Which Overwatch 2 hacks should I choose?',
    a: 'The right choice depends on the features and configuration options you are looking for. Compare the available products and review their individual descriptions before making your selection.',
    aHtml: `The right choice depends on the features and configuration options you are looking for. <a href="${productsUrl}">Compare the available products</a> and review their individual descriptions before making your selection.`,
  },
  {
    id: 'windows-pc-compatibility',
    topic: 'setup',
    icon: 'compatWindows',
    q: 'Are the Overwatch 2 products compatible with Windows PC?',
    a: 'Review the compatibility information listed on each individual product page to identify the supported operating systems and requirements.',
    aHtml: `Review the compatibility information listed on each <a href="${productsUrl}">individual product page</a> to identify the supported operating systems and requirements for Windows PC shoppers.`,
  },
  {
    id: 'choose-between-ow2-products',
    topic: 'products',
    icon: 'faqEspVsScripts',
    q: 'How do I choose between different OW2 cheat products?',
    a: 'Start by comparing the features, configuration options, and specifications of the available products. Select the product that most closely matches your requirements.',
    aHtml: `Start by comparing the features, configuration options, and specifications of the <a href="${productsUrl}">available products</a>. Select the product that most closely matches your requirements.`,
  },
  {
    id: 'explore-product-collection',
    topic: 'products',
    icon: 'navFaq',
    q: 'Where can I explore the complete Overwatch 2 product collection?',
    a: 'Visit the Products section of our website to browse the available Overwatch 2 products and access their individual descriptions.',
    aHtml: `Visit the <a href="${productsUrl}">Products section</a> of our website to browse the available Overwatch 2 products and access their individual descriptions.`,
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
  title: 'Overwatch 2 hacks — product questions',
  subtitle:
    'Compare overwatch 2 hacks, PC products, aimbot and ESP listings, and the full catalog before you select access.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = ['all', 'products', 'esp', 'setup'];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about Overwatch 2 products',
  subtitle: 'Answers tied to this page—open the FAQ page for every overwatch 2 hacks topic.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}