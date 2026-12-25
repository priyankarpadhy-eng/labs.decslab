/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { SupportPage } from './pages/SupportPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'labs.decslab — We build things.',
  '/privacy': 'Privacy Policy — labs.decslab',
  '/terms': 'Terms of Service — labs.decslab',
  '/support': 'Support — labs.decslab',
};

function RouteMetaSync() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const normalized = pathname.replace(/\/+$/, '') || '/';
    document.title = ROUTE_TITLES[normalized] ?? 'Page Not Found — labs.decslab';
  }, [pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteMetaSync />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="terms-of-service" element={<Navigate to="/terms" replace />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="contact" element={<Navigate to="/support" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
