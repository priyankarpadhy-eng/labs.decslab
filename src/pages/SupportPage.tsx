import { useState } from 'react';
import { ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import type { RoutePath } from '../components/Layout';

interface SupportPageProps {
  onNavigate: (path: RoutePath) => void;
}

const SUPPORT_EMAIL = 'dev@decslab.in';

export function SupportPage({ onNavigate }: SupportPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-6 md:px-10 py-14 md:py-24 flex-1 flex flex-col justify-center">
      <div className="mb-10 pb-8 border-b border-[#E4DEF2]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#554F64] hover:text-[#12101A] transition-colors duration-150 mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C52FF] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <h1 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight text-[#12101A] leading-none mb-3">
          Support
        </h1>
        <p className="text-base md:text-lg text-[#4A4458] max-w-[50ch]">
          Need help with something built at labs.decslab? Reach us directly by email.
        </p>
      </div>

      <div className="p-8 md:p-10 rounded-3xl bg-[#12101A] text-white shadow-[0_22px_48px_rgba(18,12,38,0.22)] border border-white/10 max-w-xl">
        <p className="text-sm font-medium text-white/65 mb-2">Support email</p>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-mono text-2xl md:text-3xl font-medium text-[#C4A8FF] hover:text-white transition-colors duration-150 tracking-tight break-all block"
        >
          {SUPPORT_EMAIL}
        </a>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#8C52FF] rounded-full hover:bg-[#7A3EF2] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A8FF]"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Send Email</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-white/10 border border-white/15 rounded-full hover:bg-white/20 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A8FF]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#C4A8FF]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>
      </div>

      <p className="mt-8 text-sm text-[#554F64]">
        Also see our{' '}
        <button
          type="button"
          onClick={() => onNavigate('/privacy')}
          className="text-[#8C52FF] underline underline-offset-4 hover:text-[#6B34E8] transition-colors"
        >
          Privacy Policy
        </button>{' '}
        and{' '}
        <button
          type="button"
          onClick={() => onNavigate('/terms')}
          className="text-[#8C52FF] underline underline-offset-4 hover:text-[#6B34E8] transition-colors"
        >
          Terms of Service
        </button>
        .
      </p>
    </div>
  );
}
