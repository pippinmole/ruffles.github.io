import { site } from '@/lib/site';

export const ogSize = { width: 1200, height: 630 };

/**
 * Open Graph fields for the share image drawn by `app/og/[...path]/route.tsx`.
 * A page's `openGraph` replaces the layout's, so the site name is repeated here.
 */
export const shareImage = (path: string, alt: string) => ({
  siteName: site.name,
  images: [{ url: `/og${path}.jpg`, alt, type: 'image/jpeg', ...ogSize }],
});
