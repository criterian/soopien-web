/**
 * Single source of site-wide constants. Domain + email are PLACEHOLDERS —
 * find-and-replace when the real domain is registered. `apiUrl` points at the
 * @soopien/api service and drives the contact form; override per-environment
 * with NEXT_PUBLIC_API_URL (baked at build time, like the admin app).
 */
export const site = {
  name: 'Soopien',
  tagline: 'Your reading and film life, beautifully kept.',
  description:
    'Soopien is a social app for book readers and film lovers — build a virtual library and DVD shelf, capture clips from what you read and watch, keep streaks, and share your cultural journey.',
  url: 'https://soopien.com', // placeholder
  supportEmail: 'support@soopien.com', // placeholder
  legalEmail: 'legal@soopien.com', // placeholder
  privacyEmail: 'privacy@soopien.com', // placeholder
  company: 'Gacara',
  appStoreUrl: '#', // TODO: App Store listing
  playStoreUrl: '#', // TODO: Play Store listing
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8787',
  effectiveDate: 'July 12, 2026',
} as const;

export const nav = [
  { href: '/#features', label: 'Features' },
  { href: '/support', label: 'Support' },
  { href: '/contact', label: 'Contact' },
] as const;
