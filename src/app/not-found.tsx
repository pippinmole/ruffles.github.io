import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="shell pt-14 sm:pt-20">
      <h1 className="display text-4xl sm:text-6xl">Page not found</h1>
      <p className="mt-5 text-xl">
        There’s nothing at this address. Try the{' '}
        <Link href="/" className="text-link">
          home page
        </Link>{' '}
        or the{' '}
        <Link href="/posts/" className="text-link">
          blog
        </Link>
        .
      </p>
    </div>
  );
}
