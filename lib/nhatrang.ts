import venuesRaw from './data/nhatrang-venues.json';
import hubsRaw from './data/nhatrang-hubs.json';
import homeRaw from './data/nhatrang-home.json';
import guidesRaw from './data/nhatrang-guides.json';

export const categoryOrder = [
  'karaoke',
  'massage',
  'barbershop',
  'club',
  'bar',
  'casino',
  'imperial-tour',
  'eco-girl',
] as const;

export type CategorySlug = (typeof categoryOrder)[number];

export const featuredCategories = [
  'karaoke',
  'massage',
  'imperial-tour',
  'eco-girl',
] as const satisfies readonly CategorySlug[];

export const secondaryCategories = [
  'barbershop',
  'club',
  'bar',
  'casino',
] as const satisfies readonly CategorySlug[];

export type PhotoAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ArticleSection = {
  id: string;
  h2: string;
  content: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type VenueItem = {
  slug: string;
  category: CategorySlug;
  categoryLabel: string;
  koName: string;
  englishName: string;
  mainKeyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
  district: string;
  priceRange: string;
  operatingHours: string;
  address: string;
  googleMapEmbedUrl: string;
  googleMapLink: string;
  notRecommendedFor: string;
  verdict: string;
  highlights: string[];
  cautions: string[];
  hero: PhotoAsset;
  gallery: PhotoAsset[];
  sections: ArticleSection[];
  faqs: FaqItem[];
};

export type GuideRankItem = {
  rank: number;
  venueSlug: string;
  name: string;
  badge: string;
  tipRule: string;
  bestFor: string;
  review: string;
};

export type GuideArticle = {
  slug: string;
  category: CategorySlug;
  categoryLabel: string;
  mainKeyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
  hero: PhotoAsset;
  gallery?: PhotoAsset[];
  quick: {
    price: string;
    bestTime: string;
    area: string;
    caution: string;
  };
  verdict: string;
  introLead: string;
  ranks: GuideRankItem[];
  sections: ArticleSection[];
  faqs: FaqItem[];
};

export type HubItem = {
  slug: CategorySlug;
  label: string;
  mainKeyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
  heroImage: string;
  heroAlt: string;
  summary: string;
  quick: {
    price: string;
    bestTime: string;
    area: string;
    caution: string;
    shortDesc: string;
  };
  sections: ArticleSection[];
  faqs: FaqItem[];
};

export type HomeOverview = typeof homeRaw;

export const allVenues: VenueItem[] = venuesRaw as VenueItem[];
export const allGuides: GuideArticle[] = guidesRaw as GuideArticle[];
export const allHubs: Record<CategorySlug, HubItem> = hubsRaw as Record<CategorySlug, HubItem>;
export const homeOverview: HomeOverview = homeRaw;

export function isCategory(value: string): value is CategorySlug {
  return (categoryOrder as readonly string[]).includes(value);
}

export function categoryHref(category: CategorySlug): string {
  return `/${category}`;
}

export function venueHref(venue: Pick<VenueItem, 'category' | 'slug'>): string {
  return `/${venue.category}/${venue.slug}`;
}

export function guideHref(guide: Pick<GuideArticle, 'category' | 'slug'>): string {
  return `/${guide.category}/${guide.slug}`;
}

export function getHub(category: CategorySlug): HubItem {
  return allHubs[category];
}

export function getVenuesByCategory(category: CategorySlug): VenueItem[] {
  return allVenues.filter(v => v.category === category);
}

export function getGuidesByCategory(category: CategorySlug): GuideArticle[] {
  return allGuides.filter(g => g.category === category);
}

export function getVenue(category: string, slug: string): VenueItem | undefined {
  return allVenues.find(v => v.category === category && v.slug === slug);
}

export function getGuide(category: string, slug: string): GuideArticle | undefined {
  return allGuides.find(g => g.category === category && g.slug === slug);
}

const curatedSlugs = [
  'anova-karaoke',
  'kingdom-karaoke',
  'cherry-spa',
  'now-spa',
  'alpha-club',
  'muongthanh-game-club',
];

export function getFeaturedVenues(): VenueItem[] {
  return curatedSlugs
    .map(slug => allVenues.find(v => v.slug === slug))
    .filter((v): v is VenueItem => Boolean(v));
}

const COMPLEMENTARY_CATEGORY: Record<CategorySlug, CategorySlug[]> = {
  karaoke: ['massage', 'bar', 'club'],
  massage: ['karaoke', 'barbershop', 'casino'],
  barbershop: ['massage', 'karaoke', 'bar'],
  club: ['bar', 'karaoke', 'casino'],
  bar: ['karaoke', 'club', 'massage'],
  casino: ['massage', 'karaoke', 'imperial-tour'],
  'imperial-tour': ['karaoke', 'casino', 'massage'],
  'eco-girl': ['karaoke', 'massage', 'bar'],
};

export function getRelatedVenues(venue: VenueItem): { venue: VenueItem; reason: string }[] {
  const sameCat = allVenues
    .filter(v => v.category === venue.category && v.slug !== venue.slug)
    .slice(0, 2)
    .map(v => ({ venue: v, reason: `같은 나트랑 ${venue.categoryLabel} 비교` }));

  const compCats = COMPLEMENTARY_CATEGORY[venue.category] || ['karaoke', 'massage'];
  const comp: { venue: VenueItem; reason: string }[] = [];
  for (const c of compCats) {
    const picked = allVenues.find(v => v.category === c && v.slug !== venue.slug);
    if (picked) {
      comp.push({ venue: picked, reason: `함께 묶기 좋은 나트랑 ${picked.categoryLabel}` });
    }
    if (comp.length >= 2) break;
  }
  return [...sameCat, ...comp];
}

export type SearchEntry = {
  href: string;
  title: string;
  sub: string;
  kind: 'category' | 'venue';
  keywords: string;
};

export function getSearchIndex(): SearchEntry[] {
  const cats: SearchEntry[] = categoryOrder.map(cat => {
    const h = allHubs[cat];
    return {
      href: `/${cat}`,
      title: h.mainKeyword,
      sub: h.quick.shortDesc,
      kind: 'category',
      keywords: `${h.mainKeyword} ${h.label} ${cat} ${h.quick.area}`.toLowerCase(),
    };
  });

  const guides: SearchEntry[] = allGuides.map(g => ({
    href: guideHref(g),
    title: `${g.mainKeyword} TOP${g.ranks.length}`,
    sub: g.metaDescription.slice(0, 56),
    kind: 'category',
    keywords: `${g.mainKeyword} ${g.h1} ${g.ranks.map(r => r.name).join(' ')} top5 불건마 비교`.toLowerCase(),
  }));

  const venues: SearchEntry[] = allVenues.map(v => ({
    href: venueHref(v),
    title: v.mainKeyword,
    sub: `${v.categoryLabel} · ${v.district} · ${v.priceRange}`,
    kind: 'venue',
    keywords: `${v.mainKeyword} ${v.koName} ${v.englishName} ${v.categoryLabel} ${v.district} ${v.address}`.toLowerCase(),
  }));

  return [...cats, ...guides, ...venues];
}
