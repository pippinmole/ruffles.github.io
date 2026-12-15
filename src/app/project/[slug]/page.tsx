import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Article } from '@/components/article';
import { mdxComponents } from '@/components/mdx';
import { shareImage } from '@/lib/og';
import { getProjects, projects } from '@/lib/source';

type Props = PageProps<'/project/[slug]'>;

export const dynamicParams = false;

export const generateStaticParams = () =>
  getProjects().map((project) => ({ slug: project.slugs[0]! }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.getPage([slug]);
  if (!project) notFound();
  const { title, description } = project.data;

  return {
    title,
    description,
    alternates: { canonical: `${project.url}/` },
    openGraph: {
      type: 'article',
      title,
      description,
      ...shareImage(project.url, `${title}. ${description}`),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.getPage([slug]);
  if (!project) notFound();
  const { title, description, date, ongoing, stack } = project.data;
  const { body: Body, toc } = await project.data.load();

  const all = getProjects();
  const index = all.findIndex((other) => other.url === project.url);
  const previous = all[index - 1];
  const next = all[index + 1];

  return (
    <Article
      title={title}
      description={description}
      meta={`${ongoing ? 'Since ' : ''}${date.getUTCFullYear()}, built with ${stack.join(', ')}`}
      toc={toc}
      previous={
        previous && { url: previous.url, title: previous.data.title, label: 'Previous project' }
      }
      next={next && { url: next.url, title: next.data.title, label: 'Next project' }}
    >
      <Body components={mdxComponents} />
    </Article>
  );
}
