import type { IconName } from '../components/icons/types';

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
  a: string;
  aHtml?: string;
  scopes?: string[];
}

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'aim-controls',
    topic: 'products',
    icon: 'crosshair',
    q: 'Which aim controls are shown in the PC software?',
    a: 'The Aimbot tab shows two aim keys, smoothness, field of view, bone selection and target priority.',
  },
  {
    id: 'saved-settings',
    topic: 'setup',
    icon: 'settings',
    q: 'Where are the profile and menu controls?',
    a: 'Open the Misc tab for Save / Load Config, the menu key and hotkey options.',
  },
  {
    "id": "products",
    "topic": "products",
    "icon": "navFaq",
    "q": "Which listing includes the Overwatch 2 software?",
    "a": "The PC software card opens the product gallery. Hardware ID, UGC and cosmetic utilities have separate listings."
  },
  {
    "id": "esp",
    "topic": "esp",
    "icon": "navFaq",
    "q": "Where can I preview the ESP menu?",
    "a": "Choose the visuals screenshot in the PC software gallery to inspect the menu."
  },
  {
    "id": "setup",
    "topic": "setup",
    "icon": "navFaq",
    "q": "How do I contact product support?",
    "a": "Use the Discord card on the support page and include the product name with your question."
  },
  {
    "id": "plans",
    "topic": "plans",
    "icon": "navFaq",
    "q": "Where do I choose access?",
    "a": "Open a product detail page, select an available access option and follow its checkout link."
  }
];
export const getLandingFaqs = () => siteFaqs;
export const getAllFaqs = () => siteFaqs;
export const getProductFaqs = (_slug:string, kind:string) => siteFaqs.filter(f => kind === 'tier' || f.topic !== 'esp');
export const getBlogFaqs = (tag:string, _slug:string) => siteFaqs.filter(f => tag === 'Visuals' ? f.topic === 'esp' : f.topic === 'products');
export const compareRows = [];
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'Browse by category',
  subtitle: 'Browse answers about product selection, visual previews and checkout.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'products',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Answers tied to what you are reading—visit the FAQ page for every topic.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

