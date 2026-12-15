import type { Metadata } from 'next';

import { ProjectList } from '@/components/project-list';
import { shareImage } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Multiplayer games, a .NET library and a blockchain API.',
  alternates: {
    canonical: '/project/',
    types: { 'application/rss+xml': '/project/index.xml' },
  },
  openGraph: { type: 'website', ...shareImage('/project', 'Projects by Jonathan Ruffles') },
};

export default function ProjectsPage() {
  return (
    <div className="shell pt-14 sm:pt-20">
      <h1 className="display mb-10 text-4xl sm:text-6xl">Projects</h1>
      <ProjectList />
    </div>
  );
}
