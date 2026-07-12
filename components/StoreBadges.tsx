import { site } from '@/lib/site';

/** App Store + Google Play buttons. Inline SVG marks so no external assets load. */
export function StoreBadges({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={site.appStoreUrl}
        className="inline-flex items-center gap-3 rounded-[13px] bg-[#1A1916] px-5 py-3 text-white transition-transform hover:-translate-y-0.5"
      >
        <svg width="22" height="22" viewBox="0 0 384 512" fill="currentColor" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C60.2 141.6 0 184.8 0 272.2c0 25.8 4.7 52.5 14.1 79.9 12.6 36 58 124.3 105.4 122.8 24.8-.6 42.3-17.6 74.5-17.6 31.3 0 47.5 17.6 76.4 17.6 47.8-.7 88.9-81 100.9-117.1-64.1-30.2-52.6-88.5-52.6-89.1zm-51.1-193.3c24.4-29 22.2-55.4 21.5-64.9-21.6 1.3-46.6 14.7-60.9 31.4-15.8 18.1-25.1 40.4-23.1 63.9 23.4 1.8 44.7-10.2 62.5-30.4z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-80">Download on the</span>
          <span className="block text-base font-semibold">App Store</span>
        </span>
      </a>

      <a
        href={site.playStoreUrl}
        className="inline-flex items-center gap-3 rounded-[13px] bg-[#1A1916] px-5 py-3 text-white transition-transform hover:-translate-y-0.5"
      >
        <svg width="20" height="22" viewBox="0 0 512 512" aria-hidden>
          <path fill="#00d4ff" d="M47 24.6C40 32 36 43.5 36 58.4v395.2c0 14.9 4 26.4 11 33.8l1.3 1.3L270.6 266.9v-5.2L48.3 23.3 47 24.6z" />
          <path fill="#ffce00" d="M344.7 341.1l-74.1-74.2v-5.2l74.2-74.2 1.7 1L434 239c25.2 14.3 25.2 37.7 0 52.1l-87.6 49.7-1.7 .3z" />
          <path fill="#00f076" d="M346.4 340.8L270.6 265 47 488.5c8.3 8.8 22 9.9 37.5 1.1l261.9-148.8" />
          <path fill="#f63448" d="M346.4 190.2L84.5 41.5C69 32.6 55.3 33.8 47 42.6L270.6 265l75.8-74.8z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-80">Get it on</span>
          <span className="block text-base font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
