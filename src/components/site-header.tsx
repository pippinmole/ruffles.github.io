'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { navigation, site } from '@/lib/site';

import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header
      className={isHome ? 'absolute inset-x-0 top-0 z-10 text-white' : 'border-line border-b'}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        {/* The home page already shows the name in full, so the header leaves it out. */}
        {isHome ? (
          <span />
        ) : (
          <Link href="/" className="font-bold whitespace-nowrap hover:underline">
            {site.name}
          </Link>
        )}
        <nav aria-label="Main" className="flex items-center gap-4 sm:gap-7">
          {navigation.map(({ name, href }) => {
            const className =
              'py-2 text-[0.95rem] font-medium underline-offset-[0.4em] hover:underline aria-[current]:underline aria-[current]:decoration-2';
            return href.endsWith('/') ? (
              <Link
                key={href}
                href={href}
                className={className}
                aria-current={
                  pathname === href ? 'page' : pathname.startsWith(href) ? 'true' : undefined
                }
              >
                {name}
              </Link>
            ) : (
              <a key={href} href={href} className={className}>
                {name}
              </a>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
