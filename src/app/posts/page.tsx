import type { Metadata } from 'next';

import { PostList } from '@/components/post-list';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes on .NET, web frameworks, Kubernetes and game development.',
  alternates: {
    canonical: '/posts/',
    types: { 'application/rss+xml': '/posts/index.xml' },
  },
};

export default function PostsPage() {
  return (
    <div className="shell pt-14 sm:pt-20">
      <h1 className="display mb-10 text-4xl sm:text-6xl">Blog</h1>
      <PostList />
    </div>
  );
}
