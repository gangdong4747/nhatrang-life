import type { MetadataRoute } from 'next';
import { allGuides, allVenues, categoryOrder, guideHref, venueHref } from '@/lib/nhatrang';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteConfig.lastUpdatedIso);
  const paths = [
    '/',
    ...categoryOrder.map(cat => `/${cat}`),
    ...allGuides.map(g => guideHref(g)),
    ...allVenues.map(v => venueHref(v)),
  ];
  return paths.map(path => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
  }));
}
