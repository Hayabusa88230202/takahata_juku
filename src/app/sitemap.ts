import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/site';

const routes = ['/', '/courses', '/schedule', '/seasonal', '/about', '/classroom', '/faq', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    changeFrequency: 'weekly',
    priority: route === '/' ? 1 : 0.7
  }));
}
