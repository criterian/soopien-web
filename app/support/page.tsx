import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Support',
  description: `Get help with ${site.name} — answers to common questions and how to reach us.`,
};

const faqs = [
  {
    q: 'How do I add a book or film?',
    a: 'Tap the + button and either scan the cover with your camera or search by title. Soopien recognizes the cover and fills in the details automatically. You can then set its status — currently reading, want to read, or finished.',
  },
  {
    q: 'What are clips?',
    a: 'Clips are the moments worth keeping from what you read and watch — a quote, a place, a new word, a scene, or an image. Each clip becomes a beautiful card you can revisit or share.',
  },
  {
    q: 'How do streaks and the reading timer work?',
    a: 'Set a daily reading goal in onboarding or settings. Start the timer while you read, and every day you meet your goal extends your streak. You can base streaks on pages, duration, or both.',
  },
  {
    q: 'How do I make my profile private?',
    a: 'Profiles are private by default. You can change your visibility any time in Settings → Privacy. Private profiles are only visible to followers you approve.',
  },
  {
    q: 'What does Premium include, and how do I manage my subscription?',
    a: 'Premium unlocks the full set of features without free-tier limits. You can manage or cancel your subscription any time from your Apple App Store or Google Play account settings, or from within the app for web-based plans.',
  },
  {
    q: 'How do book clubs work?',
    a: 'You can join or create a club, read together on a shared schedule, and discuss chapter by chapter. Some clubs are free and others are paid, supporting the creator who runs them.',
  },
  {
    q: 'How do I delete my account?',
    a: 'Open Settings → Account → Delete account in the app. This removes your profile and associated content. You can also email us and we will process the deletion for you.',
  },
  {
    q: 'I found a bug or have a feature request. What should I do?',
    a: 'We would love to hear it. Use the contact form and choose the relevant topic — real people read every message.',
  },
] as const;

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <header className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">Support</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-text md:text-5xl">How can we help?</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-text2">
          Answers to the questions we hear most. Still stuck? We are one message away.
        </p>
      </header>

      <div className="mt-12 divide-y divide-divider overflow-hidden rounded-[16px] border border-border bg-surface">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-medium text-text">
              {f.q}
              <span className="shrink-0 text-terracotta transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-text2">{f.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-12 rounded-[16px] border border-border bg-bg-elev p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-text">Still need a hand?</h2>
        <p className="mx-auto mt-2 max-w-md text-text2">
          Reach out and we will get back to you as soon as we can.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="rounded-[12px] bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Contact us
          </Link>
          <a
            href={`mailto:${site.supportEmail}`}
            className="rounded-[12px] border border-border px-5 py-3 text-sm font-semibold text-text transition-colors hover:bg-fill"
          >
            {site.supportEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
