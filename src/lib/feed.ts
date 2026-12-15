import { absoluteUrl, site } from './site';
import type { Post, Project } from './source';

const escapeXml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function feedResponse(title: string, path: string, pages: (Post | Project)[]) {
  const items = pages
    .toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((page) => {
      const url = absoluteUrl(page.url);
      return `    <item>
      <title>${escapeXml(page.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${page.data.date.toUTCString()}</pubDate>
      <description>${escapeXml(page.data.description)}</description>
    </item>`;
    });

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${site.url}/</link>
    <description>${escapeXml(site.description)}</description>
    <language>en-gb</language>
    <atom:link href="${absoluteUrl(path)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml' } });
}
