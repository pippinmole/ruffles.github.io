export const site = {
  url: 'https://ruffles.pw',
  name: 'Jonathan Ruffles',
  tagline: 'Full-stack engineer and founder of emalias.app',
  description:
    'Jonathan Ruffles is a full-stack engineer at Redgate and the founder of emalias.app, a privacy-focused email aliasing service.',
};

export const socials = [
  { name: 'GitHub', href: 'https://github.com/pippinmole' },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UCROWCHDgV1bgbZvBgKu6yzA' },
  { name: 'Twitter', href: 'https://twitter.com/pippinmole' },
];

export const navigation = [
  { name: 'Projects', href: '/project/' },
  { name: 'Blog', href: '/posts/' },
  { name: 'CV', href: '/cv.pdf' },
];

/** Absolute URL for a site path, with the trailing slash that pages are served under. */
export function absoluteUrl(path: string) {
  const isFile = /\.\w+$/.test(path);
  return new URL(isFile || path.endsWith('/') ? path : `${path}/`, site.url).href;
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (date: Date) => dateFormat.format(date);
