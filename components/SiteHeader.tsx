import Link from 'next/link';
import { nav, site } from '@/lib/site';
import { Logo } from './Logo';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="shrink-0">
          <Logo height={66} />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-text2 transition-colors hover:text-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={site.appStoreUrl}
          className="rounded-[12px] bg-terracotta px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Get the app
        </a>
      </div>
    </header>
  );
}
