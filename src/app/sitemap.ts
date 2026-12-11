import type { MetadataRoute } from 'next';
import { projects } from '@/lib/portfolio';
import { siteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteOrigin}/`, changeFrequency: 'monthly', priority: 1 },
    ...projects.map(project => ({ url: `${siteOrigin}/work/${project.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
