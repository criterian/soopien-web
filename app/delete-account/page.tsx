import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Delete Your Account',
  description: `How to permanently delete your ${site.name} account and all associated data.`,
  robots: { index: true, follow: true },
};

const inAppSteps = [
  'Open the Soopien app',
  'Go to Profile → Settings (gear icon)',
  'Tap Account',
  'Tap “Delete account”',
  'Confirm — your account and all associated data are permanently deleted',
];

const deletedItems = [
  'Your account and login credentials',
  'Your library — books and films',
  'All clips (quotes, notes, words, places, images)',
  'Reviews, ratings, and comments',
  'Reading sessions, timers, and streaks',
  'Book-club memberships and activity',
  'Your public profile, username, followers, and following',
];

export default function DeleteAccountPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-10 px-5 py-16 md:py-20">
      {/* Heading */}
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-text md:text-4xl">
          Delete Your {site.name} Account
        </h1>
        <p className="text-lg leading-relaxed text-text2">
          You can permanently delete your account and all associated data using either of the options
          below. Deletion is permanent and cannot be undone.
        </p>
      </div>

      {/* Option 1 — in app */}
      <section className="space-y-4 rounded-[16px] border border-border bg-surface p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-fill text-terracotta">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" />
              <path d="M12 18h.01" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted">Option 1</p>
            <h2 className="font-display text-lg font-semibold text-text">Delete in the app</h2>
          </div>
        </div>
        <ol className="space-y-3 pl-1">
          {inAppSteps.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-xs font-bold text-terracotta">
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed text-text2">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Option 2 — email */}
      <section className="space-y-4 rounded-[16px] border border-border bg-surface p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-fill text-terracotta">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted">Option 2</p>
            <h2 className="font-display text-lg font-semibold text-text">Request by email</h2>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-text2">
          Send a deletion request to{' '}
          <a href={`mailto:${site.privacyEmail}?subject=Account%20deletion%20request`} className="font-medium text-terracotta hover:underline">
            {site.privacyEmail}
          </a>{' '}
          from the email address on your account. We will verify the request and delete your account
          within <strong className="text-text">30 days</strong>.
        </p>
      </section>

      {/* What gets deleted */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-text">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="text-terracotta">
            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          What gets deleted
        </h2>
        <ul className="space-y-2.5">
          {deletedItems.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-text2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-terracotta">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Retention callout — consistent with the Privacy Policy */}
      <div className="flex items-start gap-3 rounded-[16px] border border-border bg-bg-elev p-5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-text3">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-text">Data retention</p>
          <p className="mt-0.5 text-sm leading-relaxed text-text3">
            Your personal data is permanently removed from our systems when your account is deleted. We
            may retain a limited set of records only where required to comply with legal obligations,
            resolve disputes, or enforce our agreements, as described in our{' '}
            <a href="/privacy" className="text-terracotta hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>

      <p className="text-sm text-text3">
        Questions about deleting your account? Contact us at{' '}
        <a href={`mailto:${site.supportEmail}`} className="text-terracotta hover:underline">
          {site.supportEmail}
        </a>
        .
      </p>
    </div>
  );
}
