/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Layout, type RoutePath } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { SupportPage } from './pages/SupportPage';

const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'labs.decslab — We build things.',
  '/privacy': 'Privacy Policy — labs.decslab',
  '/terms': 'Terms of Service — labs.decslab',
  '/support': 'Support — labs.decslab',
};

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/privacy' || cleaned === '/privacy-policy') return '/privacy';
  if (cleaned === '/terms' || cleaned === '/terms-of-service') return '/terms';
  if (cleaned === '/support' || cleaned === '/contact') return '/support';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPath];
  }, [currentPath]);

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {currentPath === '/' && <HomePage onNavigate={navigate} />}
      {currentPath === '/privacy' && <PrivacyPage onNavigate={navigate} />}
      {currentPath === '/terms' && <TermsPage onNavigate={navigate} />}
      {currentPath === '/support' && <SupportPage onNavigate={navigate} />}
    </Layout>
  );
}
