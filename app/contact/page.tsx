import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with the ${site.name} team.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">Contact</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-text md:text-5xl">Get in touch</h1>
          <p className="mt-4 text-lg leading-relaxed text-text2">
            Questions, feedback, or a bug to report? Fill in the form and a real person will get back to you.
          </p>

          <div className="mt-8 space-y-5">
            <ContactMethod label="Email" value={site.supportEmail} href={`mailto:${site.supportEmail}`} />
            <ContactMethod label="Help & FAQ" value="Browse common questions" href="/support" />
            <ContactMethod label="Privacy requests" value={site.privacyEmail} href={`mailto:${site.privacyEmail}`} />
          </div>
        </div>

        <div className="rounded-[20px] border border-border bg-bg-elev p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

function ContactMethod({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="group flex items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-fill text-terracotta">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 8l7 5 7-5" />
          <rect x="3" y="5" width="18" height="14" rx="2" />
        </svg>
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-wide text-muted">{label}</span>
        <span className="text-text2 transition-colors group-hover:text-text">{value}</span>
      </span>
    </a>
  );
}
