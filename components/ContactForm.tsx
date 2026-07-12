'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const topics = ['General question', 'Technical support', 'Bug report', 'Feature request', 'Billing', 'Privacy / data request'] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill hidden fields; humans never see this one.
    if (data.get('company')) {
      setStatus('success');
      form.reset();
      return;
    }

    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      topic: String(data.get('topic') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    try {
      const res = await fetch(`${site.apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? 'Something went wrong. Please try again.');
      }
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-[16px] border border-green-bright/30 bg-green-bright/5 p-8 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-green-bright/15 text-green-bright">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 13 4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-text">Message sent</h2>
        <p className="mt-2 text-text2">
          Thanks for reaching out. We will reply to your email as soon as we can.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 rounded-[12px] border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-fill"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name">
          <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" className={inputCls} />
        </Field>
        <Field label="Email" htmlFor="email">
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputCls} />
        </Field>
      </div>

      <Field label="Topic" htmlFor="topic">
        <select id="topic" name="topic" defaultValue={topics[0]} className={inputCls}>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" htmlFor="message">
        <textarea id="message" name="message" required rows={6} maxLength={5000} className={`${inputCls} resize-y`} />
      </Field>

      {/* Honeypot: visually hidden, off-screen, not focusable */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && error ? (
        <p role="alert" className="rounded-[12px] border border-terracotta/30 bg-terracotta/5 px-4 py-3 text-sm text-terracotta">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-[14px] bg-terracotta px-6 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>

      <p className="text-center text-xs text-text3">
        By sending this message you agree to our{' '}
        <a href="/privacy" className="underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}

const inputCls =
  'w-full rounded-[12px] border border-border bg-surface px-4 py-3 text-[15px] text-text outline-none transition-colors placeholder:text-muted focus:border-terracotta';

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-text2">{label}</span>
      {children}
    </label>
  );
}
