'use client';

import type { TOCItemType } from 'fumadocs-core/toc';
import { AnchorProvider, TOCItem } from 'fumadocs-core/toc';

export function TableOfContents({ toc }: { toc: TOCItemType[] }) {
  return (
    <AnchorProvider toc={toc} single>
      <nav aria-label="On this page" className="text-[0.95rem]">
        <p className="font-bold">On this page</p>
        <ul className="border-line mt-3 border-l">
          {toc.map((item) => (
            <li key={item.url}>
              <TOCItem
                href={item.url}
                style={{ paddingLeft: `${Math.max(0, item.depth - 2) * 0.85 + 1}rem` }}
                className="text-muted hover:text-ink data-[active=true]:border-barn data-[active=true]:text-ink -ml-px block border-l-2 border-transparent py-1 leading-snug"
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
