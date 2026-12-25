import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type RoutePath = '/' | '/privacy' | '/terms' | '/support';

export const LOGO_SRC = '/assets/aistudio/Fire__1__c39497b0.png';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
  { label: 'Support', path: '/support' },
];

export function DecslabLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-white p-0.5 overflow-hidden shrink-0 shadow-[0_2px_10px_rgba(18,16,26,0.18)] ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="labs.decslab logo"
        className="w-full h-full object-contain block"
      />
    </span>
  );
}

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = currentPath === '/';

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isHome ? 'violet-sky-canvas text-[#12101A]' : 'bg-[#F7F5FB] text-[#12101A]'
      }`}
    >
      {/* Top Bar: strict 3-zone contract */}
      <header
        className={`w-full z-30 ${
          isHome
            ? 'bg-transparent'
            : 'bg-[#2A1656] border-b border-white/15 sticky top-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand lockup with uploaded DECS logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A1656] rounded-lg"
          >
            <DecslabLogo className="w-8 h-8" />
            <span className="font-sans text-xl font-semibold tracking-tight leading-none">
              labs.decslab
            </span>
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A8FF] rounded-xs ${
                    isActive
                      ? 'text-white border-[#C4A8FF]'
                      : 'text-white/80 border-transparent hover:text-white hover:border-white/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/support"
              onClick={(e) => handleNavClick(e, '/support')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white border border-white/55 rounded-full hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A8FF]"
            >
              Get in touch
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A8FF]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-white/15 bg-[#12101A] px-6 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 px-3 text-base font-medium rounded-lg transition-colors duration-150 ${
                    isActive
                      ? 'text-white bg-[#8C52FF]'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="mailto:dev@decslab.in"
              className="mt-3 py-3 px-4 text-center text-sm font-medium text-white bg-[#8C52FF] rounded-full hover:bg-[#7A3EF2] transition-colors duration-150"
            >
              Email dev@decslab.in
            </a>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Quiet Footer */}
      <footer
        className={`w-full ${
          isHome
            ? 'border-t border-[#2A1656]/15 bg-transparent text-[#24134A]'
            : 'border-t border-[#E4DEF2] bg-[#FFFFFF] text-[#554F64]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#12101A]">
              © {new Date().getFullYear()} labs.decslab
            </span>
            <span aria-hidden="true" className={isHome ? 'text-[#24134A]/40' : 'text-[#C8C0DA]'}>·</span>
            <span className="font-mono text-xs">labs.decslab.in</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/privacy"
              onClick={(e) => handleNavClick(e, '/privacy')}
              className="hover:text-[#8C52FF] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleNavClick(e, '/terms')}
              className="hover:text-[#8C52FF] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap"
            >
              Terms of Service
            </a>
            <a
              href="/support"
              onClick={(e) => handleNavClick(e, '/support')}
              className="hover:text-[#8C52FF] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap"
            >
              Support
            </a>
            <a
              href="mailto:dev@decslab.in"
              className="font-mono text-xs hover:text-[#8C52FF] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap"
            >
              dev@decslab.in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
