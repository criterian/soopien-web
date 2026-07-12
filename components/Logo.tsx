import Image from 'next/image';
import logoDark from '@/public/logo-dark.png';
import logoLight from '@/public/logo-light.png';

/**
 * Wordmark. Per the mobile app's Brand.tsx: `logo-light` is the dark-ink
 * wordmark for the light (parchment) theme; `logo-dark` is the cream wordmark
 * for dark mode. Both render and toggle via the `dark:` variant
 * (prefers-color-scheme) so it works without JS.
 */
export function Logo({ className = '', height = 28 }: { className?: string; height?: number }) {
  return (
    <span className={`inline-flex items-center ${className}`} aria-label="Soopien">
      <Image src={logoLight} alt="Soopien" priority className="w-auto dark:hidden" style={{ height }} />
      <Image src={logoDark} alt="Soopien" priority className="hidden w-auto dark:block" style={{ height }} />
    </span>
  );
}
