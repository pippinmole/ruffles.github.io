import Link from 'next/link';

import { formatDate } from '@/lib/site';
import { getPosts } from '@/lib/source';

export function PostList() {
  return (
    <ul className="divide-line border-line divide-y border-y">
      {getPosts().map(({ url, data }) => (
        <li
          key={url}
          className="group relative grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,1fr)_11rem]"
        >
          <div>
            <h3 className="text-xl font-bold">
              <Link
                href={url}
                className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {data.title}
              </Link>
            </h3>
            <p className="text-muted mt-1">{data.description}</p>
          </div>
          <time
            dateTime={data.date.toISOString().slice(0, 10)}
            className="text-muted text-[0.95rem] md:pt-1 md:text-right"
          >
            {formatDate(data.date)}
          </time>
        </li>
      ))}
    </ul>
  );
}
