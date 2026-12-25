import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { RoutePath } from '../components/Layout';

interface TermsPageProps {
  onNavigate: (path: RoutePath) => void;
}

const EFFECTIVE_DATE = 'December 24, 2026';

const SECTIONS = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'services', title: '2. Software & Services' },
  { id: 'license', title: '3. License & Acceptable Use' },
  { id: 'intellectual-property', title: '4. Intellectual Property' },
  { id: 'purchases', title: '5. Purchases & Subscriptions' },
  { id: 'third-party-links', title: '6. Third-Party Services' },
  { id: 'disclaimers', title: '7. Disclaimers & Warranties' },
  { id: 'liability', title: '8. Limitation of Liability' },
  { id: 'termination', title: '9. Termination' },
  { id: 'modifications', title: '10. Changes to Terms' },
  { id: 'contact', title: '11. Contact Information' },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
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
          Terms of Service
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
          <nav aria-label="Terms of service sections" className="flex flex-col gap-2">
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
          <section id="acceptance" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing <span className="font-medium text-[#111318]">labs.decslab.in</span> or
              downloading, installing, or using any application or software developed by labs.decslab
              (collectively, the “Services”), you agree to be bound by these Terms of Service. If
              you do not agree to these terms, please do not use the Services.
            </p>
          </section>

          <section id="services" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              2. Software &amp; Services
            </h2>
            <p>
              labs.decslab builds and maintains mobile apps, web applications, and software utilities.
              We may release updates, add or adjust functionality, fix bugs, or discontinue certain
              features or products at any time in order to maintain quality, security, and platform
              compatibility.
            </p>
          </section>

          <section id="license" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              3. License &amp; Acceptable Use
            </h2>
            <p>
              Subject to these terms, labs.decslab grants you a limited, non-exclusive, non-transferable,
              revocable license to use our software for its intended personal or internal business
              purposes. You agree not to:
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li>Use the Services for any unlawful, harmful, or fraudulent purpose.</li>
              <li>Attempt to reverse engineer, decompile, disassemble, or bypass security controls, except where permitted by applicable law.</li>
              <li>Interfere with, disrupt, or place unreasonable load on servers, APIs, or supporting infrastructure.</li>
              <li>Redistribute, sublicense, or resell our proprietary software without written permission.</li>
            </ul>
          </section>

          <section id="intellectual-property" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              4. Intellectual Property
            </h2>
            <p>
              All trademarks, names, interface designs, source code, graphics, documentation, and
              other materials associated with labs.decslab and <span className="font-medium text-[#111318]">labs.decslab.in</span> are owned by labs.decslab or licensed to us,
              and are protected by applicable intellectual property laws. Nothing in these terms
              transfers ownership of our software or brand assets to you.
            </p>
            <p className="mt-3">
              Content you create inside our applications remains yours. We claim no ownership over
              your personal files, notes, or exported work.
            </p>
          </section>

          <section id="purchases" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              5. Purchases &amp; Subscriptions
            </h2>
            <p>
              Certain labs.decslab apps or software features may be offered as paid downloads, one-time
              purchases, or recurring subscriptions. When distributed through third-party app
              stores (such as the Apple App Store or Google Play), billing, renewals, cancellations,
              and refund requests are governed by the respective store’s terms and policies.
            </p>
          </section>

          <section id="third-party-links" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              6. Third-Party Services
            </h2>
            <p>
              Our website or applications may link to or integrate with third-party platforms,
              operating system features, or external services. labs.decslab is not responsible for the
              content, availability, or privacy practices of third-party services outside our
              control.
            </p>
          </section>

          <section id="disclaimers" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              7. Disclaimers &amp; Warranties
            </h2>
            <p>
              The Services are provided on an “as is” and “as available” basis without warranties
              of any kind, whether express or implied, including implied warranties of
              merchantability, fitness for a particular purpose, or non-infringement. While we work
              to build dependable software, we do not guarantee that the Services will always be
              uninterrupted or error-free.
            </p>
          </section>

          <section id="liability" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              8. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, labs.decslab shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages, or for loss of
              data, profits, or goodwill arising out of or related to your use of (or inability to
              use) the Services.
            </p>
          </section>

          <section id="termination" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              9. Termination
            </h2>
            <p>
              You may stop using the Services at any time by discontinuing access to our website
              or uninstalling our applications. We reserve the right to suspend or terminate access
              to Services in the event of a material breach of these Terms.
            </p>
          </section>

          <section id="modifications" className="scroll-mt-24">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              10. Changes to Terms
            </h2>
            <p>
              We may revise these Terms of Service from time to time. Updated versions will be
              posted on this page with the revised effective date. Your continued use of the
              Services after any updates take effect signifies acceptance of the updated terms.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24 pt-6 border-t border-[#E5E7EB]">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[#111318] mb-3">
              11. Contact Information
            </h2>
            <p>
              For legal inquiries, licensing questions, or concerns regarding these Terms of
              Service, please contact:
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
