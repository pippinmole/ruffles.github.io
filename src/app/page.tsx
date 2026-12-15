import Image from 'next/image';
import Link from 'next/link';

import { PostList } from '@/components/post-list';
import { ProjectList } from '@/components/project-list';
import { site } from '@/lib/site';

const experience = [
  {
    name: 'Redgate Software',
    href: 'https://www.red-gate.com/',
    logo: '/img/logos/redgate.webp',
    role: 'Software Engineer',
    dates: 'July 2025 to now',
    summary:
      'I work on Redgate Monitor, which monitors databases including Postgres and Oracle. I’ve shipped compliance benchmarks for regulated customers, and led the moves from jQuery to React and from Webpack to Vite, which made production builds five times faster. I’m also on a team that works out how to use AI well in development and shares it across Redgate.',
  },
  {
    name: 'Redgate Software',
    href: 'https://www.red-gate.com/',
    logo: '/img/logos/redgate.webp',
    role: 'Software Engineering Intern',
    dates: 'July to September 2024',
    summary:
      'Migrated the company-wide product release system from .NET Framework 4.8 to .NET 8, and gave a lightning talk on observability with Sentry.',
  },
  {
    name: 'IBD Registry',
    href: 'https://ibdregistry.org.uk/',
    logo: '/img/logos/ibd-registry.webp',
    role: 'Junior Software Developer',
    dates: 'July 2023 to April 2024',
    summary:
      'Built a .NET ETL application that transforms clinical data for national analysis, secured patient data in Azure, and introduced Terraform and GitHub CI for the infrastructure.',
  },
  {
    name: 'Exit Games',
    href: 'https://www.photonengine.com/',
    logo: '/img/logos/photon.webp',
    role: 'Multiplayer programmer, Fusion Karts',
    dates: '2021',
    summary:
      'Led the multiplayer work in a team of three on an official sample game for the Photon Fusion networking library.',
  },
  {
    name: 'University of Sheffield',
    href: 'https://www.sheffield.ac.uk/',
    logo: '/img/logos/sheffield.webp',
    role: 'BEng Software Engineering with a Placement Year',
    dates: '2021 to 2025',
    summary: 'Graduated with a First.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[min(max(50rem,55vw),92svh)] flex-col overflow-hidden bg-[#0a4fc4] text-white">
        <Image
          src="/img/decay/decay-mainmenu.webp"
          alt=""
          fill
          preload
          className="farm -z-10 object-cover object-[72%_30%]"
        />
        <div className="shell pt-24 sm:pt-28">
          <h1 className="display text-[min(13vw,4.5rem)] sm:text-[min(6.9rem,calc((100vw-4rem)/9.8))] sm:whitespace-nowrap">
            {site.name}
          </h1>
          <p className="mt-5 max-w-[30rem] text-xl leading-snug font-medium sm:text-2xl">
            I’m a full-stack engineer at Redgate. I also built and run{' '}
            <a href="https://emalias.app/" className="underline underline-offset-4">
              emalias.app
            </a>
            .
          </p>
        </div>
        <p className="shell mt-auto pb-4 text-sm">
          The farm is from{' '}
          <Link href="/project/decay/" className="underline underline-offset-4">
            Decay
          </Link>
          , a survival game I made.
        </p>
      </section>

      <section aria-labelledby="projects" className="shell pt-20 sm:pt-28">
        <h2 id="projects" className="display mb-10 text-4xl sm:text-5xl">
          Projects
        </h2>
        <ProjectList />
      </section>

      <section
        aria-labelledby="experience"
        className="shell grid gap-x-16 gap-y-10 pt-20 sm:pt-28 lg:grid-cols-[18rem_minmax(0,1fr)]"
      >
        <div>
          <h2 id="experience" className="display text-4xl sm:text-5xl">
            Work
          </h2>
          <Image
            src="/img/me.webp"
            alt="Jonathan smiling, sitting beside a window"
            width={520}
            height={520}
            className="mt-8 hidden w-full rounded-lg lg:block"
          />
        </div>
        <div>
          <ul className="space-y-10">
            {experience.map((entry) => (
              <li key={entry.role}>
                <div className="flex items-center gap-4">
                  <Image
                    src={entry.logo}
                    alt=""
                    width={160}
                    height={160}
                    className="border-line size-14 shrink-0 rounded-xl border"
                  />
                  <div>
                    <h3 className="text-2xl leading-tight font-bold">
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener"
                        className="underline-offset-4 hover:underline"
                      >
                        {entry.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h3>
                    <p className="text-muted mt-1">
                      {entry.role}, {entry.dates}
                    </p>
                  </div>
                </div>
                <p className="mt-4 max-w-[38rem] text-lg leading-relaxed">{entry.summary}</p>
              </li>
            ))}
          </ul>
          {/* oxlint-disable-next-line nextjs/no-html-link-for-pages -- a static file, not a page */}
          <a href="/cv.pdf" className="text-link mt-10 inline-block text-lg">
            Read my full CV (PDF)
          </a>
        </div>
      </section>

      <section aria-labelledby="blog" className="shell pt-20 sm:pt-28">
        <h2 id="blog" className="display mb-10 text-4xl sm:text-5xl">
          Blog
        </h2>
        <PostList />
      </section>
    </>
  );
}
