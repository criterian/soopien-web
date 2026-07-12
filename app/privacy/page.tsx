import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { LegalPage, Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses, and protects your personal information.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This Privacy Policy explains how ${site.company} ("we", "us") collects, uses, and shares information when you use the ${site.name} mobile app and this website (together, the "Service").`}
    >
      <Section n={1} title="Information We Collect">
        <p>We collect the following categories of information:</p>
        <ul>
          <li>
            <strong>Account information.</strong> When you register, we collect your email address and the
            username you choose. If you sign in with Google or Apple, we receive basic profile information
            from that provider (such as your name and email) as permitted by your settings.
          </li>
          <li>
            <strong>Content you create.</strong> The books and films you add to your library, reading and
            watching progress, clips (quotes, notes, places, words, images you capture), reviews, ratings,
            reading-session timers, streaks, comments, and book-club activity.
          </li>
          <li>
            <strong>Photos and camera.</strong> When you scan a book cover or add a photo, the image is
            processed to recognize the book and to display it in your library. We only access your camera
            and photo library when you actively choose to add content.
          </li>
          <li>
            <strong>Social information.</strong> The accounts you follow, your followers, and your profile
            visibility settings.
          </li>
          <li>
            <strong>Usage and device information.</strong> Basic technical data such as device type,
            operating system, app version, and diagnostic logs used to keep the Service reliable.
          </li>
          <li>
            <strong>Purchase information.</strong> If you subscribe to a premium plan or a paid club, our
            payment processors handle your payment details. We receive confirmation of your subscription
            status but never your full card number.
          </li>
        </ul>
      </Section>

      <Section n={2} title="How We Use Your Information">
        <ul>
          <li>To provide, maintain, and improve the Service and its features.</li>
          <li>To build your personal library, clips, streaks, and social feed.</li>
          <li>To recognize book covers and enrich entries with metadata (titles, authors, posters, and encyclopedic details).</li>
          <li>To send you notifications you have enabled (for example, streak reminders and social activity).</li>
          <li>To process subscriptions and creator payouts.</li>
          <li>To keep the Service secure, prevent abuse, and enforce our Terms.</li>
          <li>To respond to your support requests.</li>
        </ul>
      </Section>

      <Section n={3} title="How Information Is Shared">
        <p>
          We do not sell your personal information. We share information only with service providers that
          help us operate the Service, and only as needed:
        </p>
        <ul>
          <li>
            <strong>Hosting &amp; database</strong> — our self-hosted Supabase (Postgres, authentication,
            storage) and Redis infrastructure store your account and content.
          </li>
          <li>
            <strong>Media &amp; metadata providers</strong> — book, film, place, video, and encyclopedia
            data may be retrieved from services such as TMDB, OMDb, Google Places, YouTube, and Wikipedia to
            enrich your entries.
          </li>
          <li>
            <strong>Image recognition</strong> — cover and photo scanning may be processed by OpenAI's
            vision service to identify the book or content.
          </li>
          <li>
            <strong>Payments</strong> — subscriptions and payouts are handled by our payment partners
            (including Stripe, Lemon Squeezy, and Apple/Google in-app purchases via RevenueCat).
          </li>
          <li>
            <strong>Notifications</strong> — push notifications are delivered through the Expo push service
            and Apple/Google notification gateways.
          </li>
          <li>
            <strong>Content delivery</strong> — reading-music audio is streamed via Cloudflare.
          </li>
        </ul>
        <p>
          We may also disclose information if required by law, to protect our rights, or in connection with a
          business transfer. Content you make public (such as a public profile, reviews, or shared clips) is
          visible to other users according to your settings.
        </p>
      </Section>

      <Section n={4} title="Data Retention">
        <p>
          We keep your information for as long as your account is active or as needed to provide the Service.
          When you delete your account, we delete or anonymize your personal information within a reasonable
          period, except where we must retain certain records to comply with legal obligations, resolve
          disputes, or enforce our agreements.
        </p>
      </Section>

      <Section n={5} title="Your Rights & Choices">
        <ul>
          <li>
            <strong>Access &amp; correction.</strong> You can view and edit most of your information directly
            in the app.
          </li>
          <li>
            <strong>Account deletion.</strong> You can delete your account at any time from within the app
            (Settings → Account), which removes your profile and associated content as described above. You
            may also email us at <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a> to request
            deletion.
          </li>
          <li>
            <strong>Notifications.</strong> You can turn push notifications on or off in the app or in your
            device settings.
          </li>
          <li>
            <strong>Privacy settings.</strong> You control whether your profile is public or private and who
            can follow you.
          </li>
          <li>
            Depending on where you live, you may have additional rights under laws such as the GDPR or CCPA,
            including the right to access, correct, delete, or port your data, and to object to certain
            processing. Contact us to exercise these rights.
          </li>
        </ul>
      </Section>

      <Section n={6} title="Data Security">
        <p>
          We use administrative, technical, and organizational safeguards to protect your information,
          including encryption in transit and access controls. No method of transmission or storage is
          completely secure, so we cannot guarantee absolute security.
        </p>
      </Section>

      <Section n={7} title="International Transfers">
        <p>
          Your information may be processed in countries other than your own. Where required, we take steps to
          ensure your information receives an adequate level of protection wherever it is processed.
        </p>
      </Section>

      <Section n={8} title="Children's Privacy">
        <p>
          The Service is not directed to children under 13 (or the minimum age required in your country), and
          we do not knowingly collect personal information from them. If you believe a child has provided us
          with personal information, please contact us and we will delete it.
        </p>
      </Section>

      <Section n={9} title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated"
          date above and, for material changes, provide additional notice through the Service.
        </p>
      </Section>

      <Section n={10} title="Contact Us">
        <p>
          If you have questions about this Privacy Policy or your information, contact us at{' '}
          <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
