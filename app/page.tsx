import Image from 'next/image';
import { site } from '@/lib/site';
import { StoreBadges } from '@/components/StoreBadges';

const features = [
  {
    title: 'Virtual Library',
    body: 'Add every book you read to a personal shelf. Track what you are currently reading, want to read, or have finished — snap a cover and it fills in the details automatically.',
    icon: 'book',
  },
  {
    title: 'DVD Shelf for Films',
    body: 'Keep a beautiful shelf of the films you love and want to watch. Ratings, metadata, and posters, all in one place.',
    icon: 'film',
  },
  {
    title: 'Clips',
    body: 'Capture the moments that stay with you — a quote, a place, a new word, a scene — and turn them into shareable cards from what you read and watch.',
    icon: 'quote',
  },
  {
    title: 'Reading Timer & Streaks',
    body: 'Set a daily goal, start the timer, and build a streak. Small, steady sessions add up — and Soopien celebrates every one.',
    icon: 'timer',
  },
  {
    title: 'Feed & Community',
    body: 'Follow readers and film lovers, see what they are into, and share your own cultural journey with people who get it.',
    icon: 'people',
  },
  {
    title: 'Book Clubs',
    body: 'Join or run a club, read together on a schedule, and discuss chapter by chapter without spoilers.',
    icon: 'club',
  },
] as const;

const stats = [
  { value: 'Books & films', label: 'One place for everything you read and watch' },
  { value: 'Clips', label: 'Save the moments worth keeping' },
  { value: 'Streaks', label: 'Turn a habit into a ritual' },
] as const;

const screens = [
  { src: '/screens/film.png', label: 'Films & ratings' },
  { src: '/screens/clip.png', label: 'Capture clips' },
  { src: '/screens/clips.png', label: 'Your clips' },
  { src: '/screens/films.png', label: 'DVD shelf' },
  { src: '/screens/series.png', label: 'Track series' },
  { src: '/screens/clubs.png', label: 'Book clubs' },
] as const;

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background:
              'radial-gradient(60% 55% at 50% 0%, color-mix(in srgb, var(--terracotta) 14%, transparent), transparent 70%)',
          }}
        />
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 text-center md:pt-24">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
            For readers &amp; film lovers
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.1] text-text md:text-6xl">
            Your reading and film life, beautifully kept.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text2">
            {site.name} turns passive reading and watching into something active and rewarding — a virtual
            library, a DVD shelf, clips of the moments you love, streaks that keep you going, and a
            community that shares your taste.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4">
            <StoreBadges className="justify-center" />
            <p className="text-sm text-text3">Free to start. iOS &amp; Android.</p>
          </div>

          {/* Hero screenshots */}
          <div className="mt-16 flex items-end justify-center gap-4 md:gap-6">
            <PhoneFrame src="/screens/discover.png" label="Discover" className="hidden w-44 -rotate-6 sm:block" priority />
            <PhoneFrame src="/screens/library.png" label="Your library" className="z-10 w-52 md:w-60" priority />
            <PhoneFrame src="/screens/feed.png" label="Feed" className="hidden w-44 rotate-6 sm:block" priority />
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="border-y border-border bg-bg-elev">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.value} className="text-center sm:text-left">
              <p className="font-display text-2xl font-semibold text-text">{s.value}</p>
              <p className="mt-1 text-sm text-text3">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-text md:text-4xl">
            Everything your cultural life needs
          </h2>
          <p className="mt-4 text-lg text-text2">
            Track, capture, and share — thoughtfully designed for the way you actually read and watch.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className="rounded-[16px] border border-border bg-surface p-7 transition-shadow hover:shadow-[0_2px_24px_rgba(0,0,0,0.06)]"
            >
              <div className="flex size-11 items-center justify-center rounded-[12px] bg-fill text-terracotta">
                <FeatureIcon name={f.icon} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-text">{f.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text2">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Screenshots showcase ── */}
      <section id="screens" className="scroll-mt-20 border-t border-border bg-bg-elev">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-text md:text-4xl">
              Made to be lived in
            </h2>
            <p className="mt-4 text-lg text-text2">
              Warm, calm, and unmistakably yours. Here is a look inside {site.name}.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
            {screens.map((s) => (
              <figure key={s.src} className="flex flex-col items-center">
                <PhoneFrame src={s.src} label={s.label} className="w-full max-w-[240px]" />
                <figcaption className="mt-3 text-sm font-medium text-text2">{s.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="relative overflow-hidden rounded-[24px] border border-border bg-surface px-8 py-16 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(70% 90% at 50% 0%, color-mix(in srgb, var(--terracotta) 12%, transparent), transparent 65%)',
            }}
          />
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold text-text md:text-4xl">
            Start keeping your reading life today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-text2">
            Download {site.name} and turn every book and film into something you can hold onto.
          </p>
          <StoreBadges className="mt-9 justify-center" />
        </div>
      </section>
    </>
  );
}

/** A phone frame rendering an app screenshot. Aspect matches the source PNGs (1320×2868). */
function PhoneFrame({
  src,
  label,
  className = '',
  priority = false,
}: {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[26px] border border-border bg-bg shadow-[0_8px_40px_rgba(0,0,0,0.10)] ${className}`}
      style={{ aspectRatio: '1320 / 2868' }}
    >
      <Image
        src={src}
        alt={`${site.name} — ${label}`}
        fill
        priority={priority}
        sizes="(max-width: 768px) 45vw, 260px"
        className="object-cover"
      />
    </div>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (name) {
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" />
          <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
        </svg>
      );
    case 'film':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4" />
        </svg>
      );
    case 'quote':
      return (
        <svg {...common}>
          <path d="M7 7h4v6a4 4 0 0 1-4 4M13 7h4v6a4 4 0 0 1-4 4" />
        </svg>
      );
    case 'timer':
      return (
        <svg {...common}>
          <circle cx="12" cy="13" r="8" />
          <path d="M12 13V9M9 2h6" />
        </svg>
      );
    case 'people':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M21 20a6 6 0 0 0-4-5.6" />
        </svg>
      );
    case 'club':
      return (
        <svg {...common}>
          <path d="M12 21s-7-4.35-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 19 12c0 4.65-7 9-7 9z" />
        </svg>
      );
    default:
      return null;
  }
}
