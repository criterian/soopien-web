import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { LegalPage, Section } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `The terms that govern your use of ${site.name}.`,
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`These Terms & Conditions ("Terms") govern your use of the ${site.name} app and website, operated by ${site.company}. By using the Service, you agree to these Terms.`}
    >
      <Section n={1} title="Eligibility & Accounts">
        <p>
          You must be at least 13 years old (or the minimum age required in your country) to use the Service.
          You are responsible for the accuracy of your account information and for keeping your credentials
          secure. You are responsible for all activity that occurs under your account.
        </p>
      </Section>

      <Section n={2} title="Your Content">
        <p>
          You retain ownership of the content you create — your library entries, clips, reviews, comments, and
          other contributions ("User Content"). By posting User Content, you grant us a non-exclusive,
          worldwide, royalty-free license to host, store, reproduce, and display it as needed to operate and
          provide the Service, including showing it to other users according to your privacy settings.
        </p>
        <p>You represent that you have the rights to the content you post and that it does not infringe the rights of others.</p>
      </Section>

      <Section n={3} title="Acceptable Use">
        <p>You agree not to:</p>
        <ul>
          <li>Violate any law or the rights of others, including intellectual-property rights.</li>
          <li>Post content that is unlawful, harassing, hateful, defamatory, sexually explicit involving minors, or otherwise objectionable.</li>
          <li>Upload malware, attempt to disrupt the Service, or gain unauthorized access to any system or data.</li>
          <li>Scrape, harvest, or resell data from the Service without our permission.</li>
          <li>Impersonate others or misrepresent your affiliation.</li>
        </ul>
        <p>
          We may remove content or suspend accounts that violate these Terms. We operate a zero-tolerance
          policy for objectionable content and abusive behavior, and provide tools to report and block users.
        </p>
      </Section>

      <Section n={4} title="Subscriptions & Payments">
        <p>
          {site.name} offers free features and optional paid subscriptions (Premium) and paid book clubs.
          Prices and features are shown before purchase.
        </p>
        <ul>
          <li>
            Purchases made through the Apple App Store or Google Play are billed by, and subject to the terms
            of, the respective app store. Subscriptions renew automatically unless canceled at least 24 hours
            before the end of the current period, and you can manage or cancel them in your app-store account
            settings.
          </li>
          <li>
            Purchases made outside the app stores are handled by our payment partners. Except where required
            by law, payments are non-refundable.
          </li>
          <li>
            Creators of paid clubs may receive payouts subject to separate creator terms and applicable fees.
          </li>
        </ul>
      </Section>

      <Section n={5} title="Third-Party Content & Services">
        <p>
          The Service displays information from third-party sources (such as book, film, place, video, and
          encyclopedia data). We do not own or endorse this content and are not responsible for its accuracy.
          Your use of third-party services may be subject to their own terms.
        </p>
      </Section>

      <Section n={6} title="Intellectual Property">
        <p>
          The Service, including its design, software, and the {site.name} name and logo, is owned by{' '}
          {site.company} and protected by intellectual-property laws. We grant you a limited, non-transferable,
          revocable license to use the Service for personal, non-commercial purposes in accordance with these
          Terms.
        </p>
      </Section>

      <Section n={7} title="Termination">
        <p>
          You may stop using the Service and delete your account at any time. We may suspend or terminate your
          access if you violate these Terms or if necessary to protect the Service or other users. Provisions
          that by their nature should survive termination will survive.
        </p>
      </Section>

      <Section n={8} title="Disclaimers">
        <p>
          The Service is provided "as is" and "as available" without warranties of any kind, whether express
          or implied, including fitness for a particular purpose and non-infringement. We do not warrant that
          the Service will be uninterrupted, error-free, or secure.
        </p>
      </Section>

      <Section n={9} title="Limitation of Liability">
        <p>
          To the maximum extent permitted by law, {site.company} will not be liable for any indirect,
          incidental, special, consequential, or punitive damages, or any loss of data, profits, or goodwill,
          arising from your use of the Service. Our total liability for any claim will not exceed the greater
          of the amount you paid us in the 12 months before the claim or USD 50.
        </p>
      </Section>

      <Section n={10} title="Changes to the Service or Terms">
        <p>
          We may modify or discontinue features, and we may update these Terms from time to time. If we make
          material changes, we will provide notice through the Service. Your continued use after changes take
          effect constitutes acceptance of the updated Terms.
        </p>
      </Section>

      <Section n={11} title="Governing Law">
        <p>
          These Terms are governed by the laws of the jurisdiction in which {site.company} operates, without
          regard to conflict-of-law principles. Disputes will be resolved in the courts of that jurisdiction,
          unless applicable law provides otherwise.
        </p>
      </Section>

      <Section n={12} title="Contact">
        <p>
          Questions about these Terms? Email us at <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
