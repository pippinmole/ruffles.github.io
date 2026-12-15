import Image from 'next/image';
import Link from 'next/link';

import { getProjects, type Project } from '@/lib/source';

import { ClipVideo } from './clip';

function ProjectText({ project }: { project: Project }) {
  const { title, description, stack } = project.data;

  return (
    <>
      <h3 className="display text-2xl sm:text-3xl">
        {/* The link stretches over the whole card, leaving the clip button above it. */}
        <Link
          href={project.url}
          className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-3 max-w-[34rem] text-lg leading-relaxed">{description}</p>
      <p className="text-muted mt-3 text-[0.95rem]">{stack.join(', ')}</p>
    </>
  );
}

function ProjectCover({ cover }: { cover: NonNullable<Project['data']['cover']> }) {
  const className = 'size-full object-cover';
  // Decay's clip is scaled up a little so Unity's scene gizmo falls outside the frame.
  const hidesGizmo = cover.video?.startsWith('/img/decay-photodump/');

  return (
    <div className="border-line relative mb-5 aspect-[16/10] overflow-hidden rounded-lg border [&>button]:z-10">
      {cover.video ? (
        <ClipVideo
          src={cover.video}
          label={cover.alt}
          className={hidesGizmo ? `${className} origin-bottom-left scale-110` : className}
        />
      ) : (
        <Image src={cover.src} alt={cover.alt} fill className={className} />
      )}
    </div>
  );
}

/** The first four projects lead with pictures, the rest are listed beneath them. */
export function ProjectList() {
  const projects = getProjects();

  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {projects.slice(0, 4).map((project) => (
        <div key={project.url} className="group relative">
          {project.data.cover && <ProjectCover cover={project.data.cover} />}
          <ProjectText project={project} />
        </div>
      ))}
      <div className="grid gap-x-8 gap-y-10 md:col-span-2 md:grid-cols-3">
        {projects.slice(4).map((project) => (
          <div key={project.url} className="group border-line relative border-t pt-6">
            <ProjectText project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
