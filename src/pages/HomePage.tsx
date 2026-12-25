import React, { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Layers, Terminal } from 'lucide-react';
import { DecslabLogo, type RoutePath } from '../components/Layout';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const SUPPORT_EMAIL = 'dev@decslab.in';

function DoodleCloud({ className = 'w-16' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M21 41C11.6 41 5 35.1 5 27.6C5 21.1 10.1 15.8 16.9 14.8C19.5 7.9 26.8 3 35.5 3C43.1 3 49.7 6.8 53 12.6C54.9 11.9 57 11.5 59.2 11.5C67.4 11.5 74.1 17.5 74.9 25.1C81.2 26.1 86 30.8 86 36.4C86 39.2 84.7 41 81.2 41H21Z"
        fill="#FFFFFF"
        stroke="#12101A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M17 34H72"
        stroke="#DDD3F5"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DoodleBird({ className = 'w-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M36 22C36 13.7 29.8 7 22.5 7C16.2 7 11 11.5 9.8 17.5L4 20L9.6 22.5C10.5 30 16.5 36 24 36C31.5 36 37 30.5 37 23.5"
        fill="#FFFFFF"
        stroke="#12101A"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 21C32 19 37 20 40 24C36 27 30.5 28 25 26"
        fill="#FFFFFF"
        stroke="#12101A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 15L43 13"
        stroke="#12101A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="17.5" cy="17.5" r="2" fill="#12101A" />
      <path d="M21 36V42M28 35.5V42" stroke="#12101A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function HeroCloudCenterpiece() {
  return (
    <div className="relative w-full max-w-[660px] mx-auto select-none">
      <svg
        viewBox="0 0 720 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto cloud-shadow"
        role="img"
        aria-label="Illustration of a winged laptop resting on a cloud"
      >
        <defs>
          <radialGradient id="cloudLit" cx="50%" cy="28%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#F4F0FC" />
            <stop offset="100%" stopColor="#D7CCF2" />
          </radialGradient>
          <radialGradient id="cloudWarm" cx="38%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#ECE6FA" />
            <stop offset="100%" stopColor="#CBBBEF" />
          </radialGradient>
          <linearGradient id="screenGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#241547" />
            <stop offset="55%" stopColor="#141022" />
            <stop offset="100%" stopColor="#0E0B16" />
          </linearGradient>
          <linearGradient id="bodyMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E1DCF0" />
            <stop offset="50%" stopColor="#FAF8FF" />
            <stop offset="100%" stopColor="#C9C0E0" />
          </linearGradient>
        </defs>

        {/* Back Cloud Puffs */}
        <ellipse cx="215" cy="245" rx="110" ry="72" fill="#EFEAFA" />
        <ellipse cx="505" cy="240" rx="122" ry="78" fill="#EBE5F8" />
        <ellipse cx="360" cy="215" rx="145" ry="92" fill="url(#cloudLit)" />

        {/* Left wing */}
        <g transform="translate(178 88) rotate(-8)">
          <path
            d="M118 82C92 48 64 16 26 8C16 6 10 14 14 23C19 34 32 42 46 47C26 42 10 42 8 52C6 61 18 68 38 71C22 71 14 77 16 85C18 93 34 97 56 96C40 100 32 106 36 113C40 120 58 122 86 112L118 98V82Z"
            fill="#FFFFFF"
            stroke="#12101A"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M96 86C74 62 54 44 32 30M88 94C64 78 44 70 25 65M86 101C66 95 48 92 34 92"
            stroke="#12101A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Right wing */}
        <g transform="translate(424 88) rotate(8) scale(-1 1) translate(-128 0)">
          <path
            d="M118 82C92 48 64 16 26 8C16 6 10 14 14 23C19 34 32 42 46 47C26 42 10 42 8 52C6 61 18 68 38 71C22 71 14 77 16 85C18 93 34 97 56 96C40 100 32 106 36 113C40 120 58 122 86 112L118 98V82Z"
            fill="#FFFFFF"
            stroke="#12101A"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M96 86C74 62 54 44 32 30M88 94C64 78 44 70 25 65M86 101C66 95 48 92 34 92"
            stroke="#12101A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Laptop floating on cloud */}
        <g transform="translate(238 66)">
          <rect x="6" y="12" width="234" height="154" rx="18" fill="#12101A" opacity="0.24" />
          <rect
            x="0"
            y="0"
            width="244"
            height="158"
            rx="16"
            fill="url(#screenGlow)"
            stroke="#362A52"
            strokeWidth="3"
          />
          {/* Minimal code lines themed in #8C52FF and lavender */}
          <rect x="24" y="24" width="12" height="12" rx="3" fill="#8C52FF" />
          <rect x="46" y="27" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.24" />

          <rect x="24" y="54" width="46" height="7" rx="3.5" fill="#C4A8FF" />
          <rect x="78" y="54" width="84" height="7" rx="3.5" fill="#FFFFFF" opacity="0.78" />

          <rect x="40" y="72" width="98" height="7" rx="3.5" fill="#8C52FF" />
          <rect x="146" y="72" width="38" height="7" rx="3.5" fill="#FFFFFF" opacity="0.28" />

          <rect x="40" y="90" width="68" height="7" rx="3.5" fill="#FFFFFF" opacity="0.42" />
          <rect x="116" y="90" width="76" height="7" rx="3.5" fill="#D4BFFF" />

          <rect x="24" y="108" width="58" height="7" rx="3.5" fill="#FFFFFF" opacity="0.3" />
          <rect x="24" y="126" width="112" height="7" rx="3.5" fill="#FFFFFF" opacity="0.16" />

          <rect x="198" y="90" width="5" height="10" rx="1.5" fill="#8C52FF" />

          {/* Laptop aluminum base */}
          <path
            d="M-26 158H270L256 176C252 181 245 184 238 184H6C-1 184 -8 181 -12 176L-26 158Z"
            fill="url(#bodyMetal)"
            stroke="#9B8FB8"
            strokeWidth="1.5"
          />
          <rect x="94" y="162" width="56" height="6" rx="3" fill="#9E93BA" opacity="0.65" />
        </g>

        {/* Hand-drawn sparkles */}
        <path
          d="M174 72L177 81L186 84L177 87L174 96L171 87L162 84L171 81L174 72Z"
          fill="#8C52FF"
          stroke="#12101A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M542 58L544 65L551 67L544 69L542 76L540 69L533 67L540 65L542 58Z"
          fill="#FFFFFF"
          stroke="#12101A"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Foreground Cloud Billows */}
        <ellipse cx="145" cy="282" rx="92" ry="64" fill="url(#cloudWarm)" />
        <ellipse cx="576" cy="280" rx="96" ry="66" fill="url(#cloudWarm)" />
        <ellipse cx="264" cy="272" rx="116" ry="74" fill="url(#cloudLit)" />
        <ellipse cx="458" cy="270" rx="122" ry="76" fill="url(#cloudLit)" />
        <ellipse cx="360" cy="294" rx="220" ry="64" fill="url(#cloudLit)" />
        <ellipse cx="210" cy="316" rx="126" ry="44" fill="#DFD5F5" opacity="0.72" />
        <ellipse cx="500" cy="318" rx="134" ry="42" fill="#D7CBEF" opacity="0.76" />
        <ellipse cx="360" cy="312" rx="190" ry="48" fill="#FBF9FF" />
      </svg>
    </div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [copied, setCopied] = useState(false);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    event.preventDefault();
    onNavigate(path);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="labs.decslab Software Lab"
      className="flex-1 flex flex-col justify-between relative overflow-x-clip pt-6 pb-10 md:pt-10 md:pb-12"
    >
      {/* Decorative soft edge cloud left */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-[-110px] top-[18%] w-[260px] h-[160px] rounded-full bg-white/60 blur-xl"
      />

      {/* Main Centered Stage */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-10 relative flex-1 flex flex-col justify-center">
        {/* Bold Condensed White Headline */}
        <div className="text-center relative z-10 mb-2 md:mb-0">
          <h1
            className="font-display font-black uppercase tracking-[-0.015em] text-white leading-[0.88] select-none drop-shadow-[0_6px_28px_rgba(32,14,72,0.34)]"
            style={{ fontSize: 'clamp(4rem, 10.5vw, 7.5rem)' }}
          >
            WE BUILD
            <br />
            THINGS
          </h1>
        </div>

        {/* Floating Doodles */}
        <div className="hidden md:block absolute left-[18%] top-[19%] pointer-events-none z-0">
          <DoodleCloud className="w-16" />
        </div>
        <div className="hidden md:block absolute right-[20%] top-[53%] pointer-events-none z-10">
          <DoodleCloud className="w-14" />
        </div>

        {/* 3-Column Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 relative z-10 -mt-2 md:-mt-10 lg:-mt-14">
          {/* Left Floating Obsidian Cards */}
          <div className="lg:col-span-3 flex flex-col gap-3 order-2 lg:order-1 lg:pt-28 max-w-sm mx-auto lg:mx-0 w-full">
            <div className="rounded-2xl bg-[#12101A] text-white p-4 flex items-center gap-3.5 shadow-[0_18px_40px_rgba(18,12,38,0.34)] border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-[#8C52FF]/25 text-[#C4A8FF] flex items-center justify-center shrink-0">
                <Code2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-[13px] leading-snug text-white/90">
                Practical apps &amp; software crafted at{' '}
                <span className="font-mono text-[#C4A8FF]">labs.decslab.in</span>.
              </p>
            </div>

            <div className="rounded-2xl bg-[#12101A] text-white p-4 shadow-[0_18px_40px_rgba(18,12,38,0.34)] border border-white/10">
              <p className="text-xs font-medium text-white/60 mb-3">What we ship</p>
              <div className="flex flex-col gap-2.5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/90">Mobile Apps</span>
                  <Layers className="w-4 h-4 text-[#C4A8FF] shrink-0" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <span className="text-white/90">Web Software</span>
                  <Terminal className="w-4 h-4 text-[#8C52FF] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* Center Cloud & Winged Laptop + Primary CTA */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center relative">
            <HeroCloudCenterpiece />

            {/* Brand-violet primary action seated on the cloud */}
            <div className="-mt-16 sm:-mt-20 md:-mt-24 relative z-20 flex flex-col items-center">
              <a
                href="/support"
                onClick={(e) => handleLinkClick(e, '/support')}
                className="group inline-flex items-center gap-4 pl-7 pr-2 py-2 rounded-full bg-[#8C52FF] text-white font-medium text-sm sm:text-base shadow-[0_14px_30px_rgba(42,22,86,0.34)] hover:bg-[#7A3EF2] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12101A] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <span>Get in touch</span>
                <span className="w-10 h-10 rounded-full bg-[#12101A] text-white flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Floating Obsidian Support Card */}
          <div className="lg:col-span-3 order-3 lg:pb-16 max-w-sm mx-auto lg:mx-0 w-full relative">
            <div className="hidden lg:block absolute -top-9 right-10 pointer-events-none z-20">
              <DoodleBird className="w-11" />
            </div>

            <div className="rounded-3xl bg-[#12101A] text-white p-5 shadow-[0_22px_48px_rgba(18,12,38,0.38)] border border-white/10">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs text-white/65">Direct support</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-xs font-medium text-white bg-[#8C52FF] hover:bg-[#7A3EF2] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-mono text-lg font-medium text-white hover:text-[#C4A8FF] transition-colors block truncate mb-5"
              >
                {SUPPORT_EMAIL}
              </a>

              {/* Brand-Violet Lab Card showcasing the DECS Logo */}
              <div className="rounded-2xl brand-card-mesh p-4 aspect-[1.6/1] flex flex-col justify-between text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-white/90 tracking-tight">
                    labs.decslab.in
                  </span>
                  <span className="text-[11px] font-medium text-white/85">
                    Software Lab
                  </span>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold uppercase tracking-tight leading-none text-white">
                    labs.decslab
                  </span>
                  <DecslabLogo className="w-9 h-9 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Grounded Tagline */}
        <div className="text-center mt-10 md:mt-14 relative z-10">
          <p className="font-sans text-xl sm:text-2xl md:text-[1.75rem] font-medium tracking-tight text-[#12101A] leading-snug max-w-xl mx-auto">
            Focused apps and dependable software, built for everyday use.
          </p>
        </div>
      </div>
    </section>
  );
}
