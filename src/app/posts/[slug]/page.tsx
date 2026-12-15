import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Article } from '@/components/article';
import { mdxComponents } from '@/components/mdx';
import { shareImage } from '@/lib/og';
import { formatDate } from '@/lib/site';
import { getPosts, posts } from '@/lib/source';

type Props = PageProps<'/posts/[slug]'>;

export const dynamicParams = false;

export const generateStaticParams = () => getPosts().map((post) => ({ slug: post.slugs[0]! }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.getPage([slug]);
  if (!post) notFound();
  const { title, description, date } = post.data;

  return {
    title,
    description,
    alternates: { canonical: `${post.url}/` },
    openGraph: {
      type: 'article',
      title,
      description,
      publishedTime: date.toISOString(),
      ...shareImage(post.url, title),
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.getPage([slug]);
  if (!post) notFound();
  const { title, description, date, tags, wide } = post.data;
  const { body: Body, toc } = await post.data.load();

  const all = getPosts();
  const index = all.findIndex((other) => other.url === post.url);
  const older = all[index + 1];
  const newer = all[index - 1];

  return (
    <Article
      title={title}
      description={description}
      meta={
        <>
          <time dateTime={date.toISOString().slice(0, 10)}>{formatDate(date)}</time>
          {tags.length > 0 && <>, filed under {tags.join(' and ')}</>}
        </>
      }
      toc={toc}
      wide={wide}
      previous={older && { url: older.url, title: older.data.title, label: 'Older post' }}
      next={newer && { url: newer.url, title: newer.data.title, label: 'Newer post' }}
    >
      <Body components={mdxComponents} />
    </Article>
  );
}
