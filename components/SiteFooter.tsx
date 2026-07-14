import Link from 'next/link';
import { site } from '@/lib/site';
import { Logo } from './Logo';

const columns = [
  {
    title: 'Product',
    links: [
      { href: '/#features', label: 'Features' },
      { href: '/#screens', label: 'Screens' },
      { href: site.appStoreUrl, label: 'App Store', external: true },
      { href: site.playStoreUrl, label: 'Google Play', external: true },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/support', label: 'Help & FAQ' },
      { href: '/contact', label: 'Contact us' },
      { href: `mailto:${site.supportEmail}`, label: site.supportEmail, external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms & Conditions' },
      { href: '/delete-account', label: 'Delete account' },
    ],
  },
] as const;

export function SiteFooter() {
  const year = 2026; // Date.* is unavailable at build in this env; bump on release
  return (
    <footer className="border-t border-border bg-bg-elev">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo height={34} />
          <p className="mt-4 text-sm leading-relaxed text-text3">{site.tagline}</p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  {'external' in link && link.external ? (
                    <a href={link.href} className="text-sm text-text2 transition-colors hover:text-text">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-sm text-text2 transition-colors hover:text-text">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-divider">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-text3 sm:flex-row">
          <p>
            © {year} {site.company}. All rights reserved.
          </p>
          <p>Made for readers and film lovers.</p>
        </div>
      </div>
    </footer>
  );
}
