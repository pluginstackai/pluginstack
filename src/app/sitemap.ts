import type { MetadataRoute } from 'next';
import { site } from '../lib/data';
import { plugins, getCategories, latest, PAGE_UPDATED } from '../lib/seo';
import { GUIDES, guidePath } from '../lib/guides';
import { HUB_PAGES } from '../lib/hubs';
import { COMPARES, COMPARE_INDEX, comparePath } from '../lib/compare';
export const dynamic = 'force-static';
// Public, indexable pages only (no /api/*). URLs match what pages serve with 200 (trailing slash).
export default function sitemap(): MetadataRoute.Sitemap {
  const all = plugins(); const d = (s?: string) => (s ? new Date(`${s}T00:00:00Z`) : undefined);
  return [
    { url: `${site.url}/`, lastModified: d(latest(all)) },
    ...getCategories().map(c => ({ url: `${site.url}${c.path}`, lastModified: d(c.updated) })),
    ...all.map(p => ({ url: `${site.url}/plugins/${p.slug}/`, lastModified: d(p.modified ?? p.updated) })),
    { url: `${site.url}/guides/`, lastModified: d(GUIDES.map(g => g.modified ?? g.updated).sort().pop()) },
    ...GUIDES.map(g => ({ url: `${site.url}${guidePath(g.slug)}`, lastModified: d(g.modified ?? g.updated) })),
    { url: `${site.url}${COMPARE_INDEX.path}`, lastModified: d(COMPARE_INDEX.updated) },
    ...COMPARES.map(c => ({ url: `${site.url}${comparePath(c.slug)}`, lastModified: d(c.updated) })),
    ...HUB_PAGES.map(h => ({ url: `${site.url}${h.path}`, lastModified: d(h.updated) })),
    ...Object.entries(PAGE_UPDATED).map(([path, date]) => ({ url: `${site.url}${path}`, lastModified: d(date) })),
  ];
}
