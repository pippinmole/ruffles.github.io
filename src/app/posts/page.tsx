import type { Metadata } from 'next';

import { PostList } from '@/components/post-list';
import { shareImage } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes on .NET, web frameworks, Kubernetes and game development.',
  alternates: {
    canonical: '/posts/',
    types: { 'application/rss+xml': '/posts/index.xml' },
  },
  openGraph: { type: 'website', ...shareImage('/posts', 'Blog by Jonathan Ruffles') },
};

export default function PostsPage() {
  return (
    <div className="shell pt-14 sm:pt-20">
      <h1 className="display mb-10 text-4xl sm:text-6xl">Blog</h1>
      <PostList />
    </div>
  );
}
