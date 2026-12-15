import type { TOCItemType } from 'fumadocs-core/toc';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { TableOfContents } from './toc';

type ArticleProps = {
  title: string;
  description: string;
  meta: ReactNode;
  toc: TOCItemType[];
  wide?: boolean;
  previous?: { url: string; title: string; label: string };
  next?: { url: string; title: string; label: string };
  children: ReactNode;
};

export function Article({
  title,
  description,
  meta,
  toc,
  wide = false,
  previous,
  next,
  children,
}: ArticleProps) {
  const showToc = !wide && toc.length > 2;

  return (
    <div className="shell pt-14 sm:pt-20">
      <div
        className={
          showToc ? 'grid grid-cols-1 gap-x-16 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)]' : ''
        }
      >
        <article className={wide ? '' : 'max-w-[44rem]'}>
          <header className="border-line border-b pb-8">
            <h1 className="display text-4xl sm:text-5xl">{title}</h1>
            <p className="text-muted mt-4 max-w-[38rem] text-xl leading-relaxed">{description}</p>
            <p className="text-muted mt-5 text-[0.95rem]">{meta}</p>
          </header>
          <div className="prose prose-lg mt-8">{children}</div>
        </article>
        {showToc && (
          <aside className="hidden lg:block">
            <div className="sticky top-8 max-h-[calc(100dvh-4rem)] overflow-y-auto">
              <TableOfContents toc={toc} />
            </div>
          </aside>
        )}
      </div>

      <nav
        aria-label="More to read"
        className="border-line mt-16 grid max-w-[44rem] gap-6 border-t pt-8 sm:grid-cols-2"
      >
        {[previous, next].map(
          (link, index) =>
            link && (
              <Link
                key={link.url}
                href={link.url}
                className={`group block ${index === 1 ? 'sm:col-start-2 sm:text-right' : ''}`}
              >
                <span className="text-muted block text-[0.95rem]">{link.label}</span>
                <span className="text-sky mt-1 block text-lg font-bold underline-offset-4 group-hover:underline">
                  {link.title}
                </span>
              </Link>
            ),
        )}
      </nav>
    </div>
  );
}
