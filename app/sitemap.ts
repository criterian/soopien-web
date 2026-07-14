import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

const routes = ['', '/support', '/contact', '/privacy', '/terms', '/delete-account'];

export default function sitemap(): MetadataRoute.Sitemap {
  // Date.* is unavailable at build in this env; omit lastModified rather than
  // hardcode a stale date — search engines fall back to crawl heuristics.
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.6,
  }));
}
