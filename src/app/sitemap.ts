import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/site';
import { getPosts, getProjects } from '@/lib/source';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/project/', '/posts/'].map((path) => ({ url: absoluteUrl(path) })),
    ...[...getProjects(), ...getPosts()].map((page) => ({
      url: absoluteUrl(page.url),
      lastModified: page.data.date,
    })),
  ];
}
