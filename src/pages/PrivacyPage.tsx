import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { RoutePath } from '../components/Layout';

interface PrivacyPageProps {
  onNavigate: (path: RoutePath) => void;
}

const EFFECTIVE_DATE = 'December 24, 2026';

const SECTIONS = [
  { id: 'overview', title: '1. Overview' },
  { id: 'information-we-collect', title: '2. Information We Collect' },
  { id: 'how-we-use-data', title: '3. How We Use Information' },
  { id: 'app-permissions', title: '4. App Data & Permissions' },
  { id: 'cookies-storage', title: '5. Cookies & Local Storage' },
  { id: 'third-parties', title: '6. Sharing & Third Parties' },
  { id: 'security-retention', title: '7. Data Retention & Security' },
  { id: 'your-rights', title: '8. Your Privacy Rights' },
  { id: 'children', title: '9. Children’s Privacy' },
  { id: 'changes', title: '10. Changes to This Policy' },
  { id: 'contact', title: '11. Contact Us' },
];

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="max-w-6xl w-full mx-auto px-6 md:px-10 py-14 md:py-20">
      <div className="mb-10 pb-8 border-b border-[#E5E7EB]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#554F64] hover:text-[#111513] transition-colors duration-150 mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C52FF] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <h1 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight text-[#111513] leading-none mb-3">
          Privacy Policy
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#554F64]">
          <span>Effective {EFFECTIVE_DATE}</span>
          <span aria-hidden="true" className="text-[#C8C0DA]">·</span>
          <span className="font-mono text-xs">labs.decslab.in</span>
          <span aria-hidden="true" className="text-[#C8C0DA]">·</span>
          <span>labs.decslab</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Table of Contents */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28 hidden lg:block">
          <p className="text-xs font-medium text-[#554F64] mb-3">On this page</p>
          <nav aria-label="Privacy policy sections" className="flex flex-col gap-2">
            {SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-sm text-[#554F64] hover:text-[#8C52FF] transition-colors duration-150 leading-snug"
              >
                {sec.title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Legal Prose */}
        <article className="lg:col-span-8 space-y-10 text-[15px] md:text-base leading-[1.7] text-[#323741] max-w-[68ch]">
          <section id="overview" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              1. Overview
            </h2>
            <p>
              labs.decslab (“we”, “our”, or “us”) operates the website{' '}
              <span className="font-medium text-[#111318]">labs.decslab.in</span> and develops mobile
              applications, web software, and digital tools. This Privacy Policy explains how we
              collect, use, protect, and disclose information when you visit our website, download
              our apps, or contact our support team.
            </p>
            <p className="mt-3">
              We aim to keep data collection minimal. We do not sell personal information to third
              parties or run invasive behavioral advertising profiles across our software.
            </p>
          </section>

          <section id="information-we-collect" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              2. Information We Collect
            </h2>
            <p>Depending on how you interact with labs.decslab, we may process the following categories of information:</p>
            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li>
                <span className="font-medium text-[#111318]">Information you provide directly:</span>{' '}
                Your name, email address, message contents, and any attachments or screenshots you
                include when emailing <a href="mailto:dev@decslab.in" className="text-[#8C52FF] hover:underline">dev@decslab.in</a> or submitting a support inquiry.
              </li>
              <li>
                <span className="font-medium text-[#111318]">Basic technical diagnostics:</span>{' '}
                When you use an app or visit our site, standard server logs or crash diagnostics
                (such as device type, operating system version, app version, and anonymized error
                reports) may be generated to keep our software reliable.
              </li>
              <li>
                <span className="font-medium text-[#111318]">Account or purchase records (if applicable):</span>{' '}
                For apps that offer optional accounts or paid subscriptions through platforms such
                as Apple App Store or Google Play, those platforms process payment details directly.
                We only receive confirmation of entitlement status and never store your full payment
                card numbers.
              </li>
            </ul>
          </section>

          <section id="how-we-use-data" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              3. How We Use Information
            </h2>
            <p>We use the information described above strictly to:</p>
            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li>Operate, maintain, and improve our website, apps, and software products.</li>
              <li>Respond to technical support requests, bug reports, and feature inquiries.</li>
              <li>Diagnose crashes, resolve compatibility issues, and maintain security.</li>
              <li>Comply with legal obligations and enforce our Terms of Service.</li>
            </ul>
          </section>

          <section id="app-permissions" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              4. App Data &amp; Permissions
            </h2>
            <p>
              Individual applications published by labs.decslab may request device permissions (such as
              camera, microphone, photo library, notifications, or local file access) solely to
              deliver the features you choose to use. Unless explicitly stated inside a specific
              app’s privacy notice, data created inside local-first apps remains on your device or
              within your personal cloud storage provider (for example, iCloud or Google Drive).
            </p>
            <p className="mt-3">
              Where an individual app offers cloud sync, analytics, or specialized third-party
              services, any app-specific disclosures are listed in that app’s store listing or
              settings screen.
            </p>
          </section>

          <section id="cookies-storage" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              5. Cookies &amp; Local Storage
            </h2>
            <p>
              The <span className="font-medium text-[#111318]">labs.decslab.in</span> website does not
              use third-party advertising trackers or cross-site tracking cookies. Essential browser
              storage may be used solely to support site functionality or remember basic UI
              preferences.
            </p>
          </section>

          <section id="third-parties" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              6. Sharing &amp; Third Parties
            </h2>
            <p>
              We do not sell, rent, or trade your personal data. We share information only with
              trusted infrastructure providers necessary to deliver our services (such as web
              hosting, email delivery, or app distribution stores), or when required by applicable
              law, valid legal process, or to protect the safety and rights of users and labs.decslab.
            </p>
          </section>

          <section id="security-retention" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              7. Data Retention &amp; Security
            </h2>
            <p>
              We retain support correspondence and technical logs only for as long as needed to
              resolve your request, maintain our software, or satisfy legal recordkeeping duties.
              We apply reasonable administrative and technical safeguards to protect information in
              transit and at rest. However, no method of electronic transmission or storage can be
              guaranteed to be 100% secure.
            </p>
          </section>

          <section id="your-rights" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              8. Your Privacy Rights
            </h2>
            <p>
              Depending on your jurisdiction, you may have the right to request access to personal
              information we hold about you, ask for corrections, request deletion, or object to
              certain processing. To exercise any of these rights, email us at{' '}
              <a href="mailto:dev@decslab.in" className="text-[#8C52FF] hover:underline">
                dev@decslab.in
              </a>{' '}
              and we will respond promptly.
            </p>
          </section>

          <section id="children" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              9. Children’s Privacy
            </h2>
            <p>
              Unless explicitly labeled otherwise, labs.decslab websites and applications are not
              directed toward children under the age of 13. We do not knowingly collect personal
              information from children. If you believe a child has provided us with personal
              information, please contact us so we can remove it promptly.
            </p>
          </section>

          <section id="changes" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              10. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy as our apps, practices, or legal requirements
              evolve. Any changes will be posted on this page with an updated effective date.
              Continued use of our website or software after changes are posted constitutes
              acknowledgment of the revised policy.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24 pt-6 border-t border-[#E5E7EB]">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              11. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or how labs.decslab handles your data,
              reach out directly:
            </p>
            <div className="mt-4 p-5 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] space-y-1 text-sm">
              <p className="font-medium text-[#111318]">labs.decslab</p>
              <p className="text-[#5B616E]">
                Website:{' '}
                <span className="font-mono text-[#111318]">labs.decslab.in</span>
              </p>
              <p className="text-[#5B616E]">
                Email:{' '}
                <a href="mailto:dev@decslab.in" className="font-mono text-[#8C52FF] hover:underline">
                  dev@decslab.in
                </a>
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
