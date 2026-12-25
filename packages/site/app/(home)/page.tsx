import Link from 'next/link';
import { siteDescription } from '@/lib/shared';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-8 px-6 py-16">
      <h1 className="text-3xl leading-tight font-light text-balance sm:text-5xl">
        {siteDescription}
      </h1>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/components/getting-started"
          className="rounded-lg bg-fd-primary px-5 py-3 font-medium text-fd-primary-foreground"
        >
          Getting started
        </Link>
        <Link
          href="/components/button/default"
          className="rounded-lg border px-5 py-3 font-medium hover:bg-fd-accent hover:text-fd-accent-foreground"
        >
          Components
        </Link>
      </div>
    </main>
  );
}
