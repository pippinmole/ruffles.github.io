import { site, socials } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-line mt-24 border-t">
      <div className="shell text-muted flex flex-col gap-4 py-10 text-[0.95rem] sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name}.{' '}
          <a
            href="https://creativecommons.org/licenses/by-nc/4.0/"
            className="underline-offset-4 hover:underline"
          >
            CC BY-NC 4.0
          </a>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map(({ name, href }) => (
            <li key={href}>
              <a href={href} rel="me" className="hover:text-ink underline-offset-4 hover:underline">
                {name}
              </a>
            </li>
          ))}
          <li>
            {/* oxlint-disable-next-line nextjs/no-html-link-for-pages -- a static file, not a page */}
            <a href="/index.xml" className="hover:text-ink underline-offset-4 hover:underline">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
