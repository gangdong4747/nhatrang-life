import cityIndex from './city-index.json';
import {activeCities, activeCitySlugs, categories, categoryOrder, type ActiveCitySlug, type CategorySlug} from './guide-data';
import {categoryKeyword, cityKeyword, hubPath} from './hub-content';
import {modifiedAt} from './page-revisions';

export type BoardLink = {href: string; title: string; label: string; city: ActiveCitySlug; category?: CategorySlug};

const featuredCategories = ['karaoke', 'massage', 'imperial-tour', 'eco-girl'] as const satisfies readonly CategorySlug[];
const tileCrops = ['50% 18%', '62% 42%', '38% 58%', '70% 70%', '46% 34%', '58% 78%', '32% 48%', '54% 62%'];

export function tileCrop(index: number) {
  return tileCrops[index % tileCrops.length];
}

export function categoryBoard(city: ActiveCitySlug, featured = false): BoardLink[] {
  const source = featured ? featuredCategories : categoryOrder;
  return source.map(category => ({
    href: hubPath(city, category),
    title: cityIndex[city].cards[category][0],
    label: categoryKeyword(city, category),
    city,
    category,
  }));
}

export function boardGroups() {
  return activeCitySlugs.map(city => ({
    city,
    name: activeCities[city].name,
    href: `/${city}`,
    keyword: cityKeyword(city),
    links: categoryOrder.map(category => ({
      href: hubPath(city, category),
      title: categories[category].name,
      label: categoryKeyword(city, category),
    })),
  }));
}

export function searchLinks(): BoardLink[] {
  return activeCitySlugs.flatMap(city => [
    {href: `/${city}`, title: cityKeyword(city), label: cityKeyword(city), city},
    ...categoryBoard(city),
  ]);
}

export function guideDate(path: string) {
  const updatedAt = modifiedAt(path);
  if (!updatedAt) return undefined;
  return new Intl.DateTimeFormat('ko-KR', {timeZone: 'Asia/Ho_Chi_Minh', month: '2-digit', day: '2-digit'}).format(new Date(updatedAt));
}
