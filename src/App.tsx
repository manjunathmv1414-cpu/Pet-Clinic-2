/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  BLOG_ARTICLES,
  CLINIC_INFO,
  VETERINARY_ROLES,
  VETERINARY_SERVICES,
} from './data/clinicData';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomeSections';
import {
  AboutPage,
  FacilitiesPage,
  ServiceDetailPage,
  ServicesOverviewPage,
  TeamPage,
  TeamProfilePage,
} from './components/ClinicPages';
import {
  ArticleDetailPage,
  BlogAndResourcesPage,
  BookingPage,
  ContactPage,
  FaqPage,
  LegalPage,
  NotFoundPage,
} from './components/EngagementPages';

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned || '/';
}

function getPageTitle(path: string): string {
  if (path === '/') return `${CLINIC_INFO.name} – Compassionate Pet Healthcare`;
  if (path === '/about') return `About Us | ${CLINIC_INFO.name}`;
  if (path === '/services') return `Veterinary Services | ${CLINIC_INFO.name}`;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const svc = VETERINARY_SERVICES.find((s) => s.slug === slug);
    return svc ? `${svc.title} | ${CLINIC_INFO.name}` : `Service Not Found | ${CLINIC_INFO.name}`;
  }
  if (path === '/team') return `Our Veterinarians | ${CLINIC_INFO.name}`;
  if (path.startsWith('/team/')) {
    const slug = path.replace('/team/', '');
    const role = VETERINARY_ROLES.find((r) => r.slug === slug);
    return role ? `${role.department} | ${CLINIC_INFO.name}` : `Profile Not Found | ${CLINIC_INFO.name}`;
  }
  if (path === '/facilities') return `Facilities & Gallery | ${CLINIC_INFO.name}`;
  if (path === '/resources') return `Pet Health Resources | ${CLINIC_INFO.name}`;
  if (path === '/blog') return `Pet Health Knowledge Centre | ${CLINIC_INFO.name}`;
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const art = BLOG_ARTICLES.find((a) => a.slug === slug);
    return art ? `${art.title} | ${CLINIC_INFO.name}` : `Article Not Found | ${CLINIC_INFO.name}`;
  }
  if (path === '/book') return `Book an Appointment | ${CLINIC_INFO.name}`;
  if (path === '/contact') return `Contact Us | ${CLINIC_INFO.name}`;
  if (path === '/faq') return `Frequently Asked Questions | ${CLINIC_INFO.name}`;
  if (path === '/privacy') return `Privacy Policy | ${CLINIC_INFO.name}`;
  if (path === '/terms') return `Terms and Conditions | ${CLINIC_INFO.name}`;
  return `Page Not Found | ${CLINIC_INFO.name}`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [bookingPrefill, setBookingPrefill] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  const handleNavigate = useCallback((path: string, prefillService?: string) => {
    const normalized = normalizePath(path);
    if (prefillService) {
      setBookingPrefill(prefillService);
    } else if (normalized !== '/book') {
      setBookingPrefill(undefined);
    }
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesOverviewPage onNavigate={handleNavigate} />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const service = VETERINARY_SERVICES.find((s) => s.slug === slug);
      if (service) {
        return <ServiceDetailPage service={service} onNavigate={handleNavigate} />;
      }
      return <NotFoundPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/team') {
      return <TeamPage onNavigate={handleNavigate} />;
    }
    if (currentPath.startsWith('/team/')) {
      const slug = currentPath.replace('/team/', '');
      const role = VETERINARY_ROLES.find((r) => r.slug === slug);
      if (role) {
        return <TeamProfilePage role={role} onNavigate={handleNavigate} />;
      }
      return <NotFoundPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/facilities') {
      return <FacilitiesPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/resources') {
      return <BlogAndResourcesPage mode="resources" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogAndResourcesPage mode="blog" onNavigate={handleNavigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      const article = BLOG_ARTICLES.find((a) => a.slug === slug);
      if (article) {
        return <ArticleDetailPage article={article} onNavigate={handleNavigate} />;
      }
      return <NotFoundPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/book') {
      return <BookingPage prefillReason={bookingPrefill} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/faq') {
      return <FaqPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/privacy') {
      return <LegalPage type="privacy" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/terms') {
      return <LegalPage type="terms" onNavigate={handleNavigate} />;
    }
    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F1E8] text-[#141B3A]">
        {/* Skip to main content for keyboard & screen reader navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-[#F2A541] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#141B3A]"
        >
          Skip to main content
        </a>

        <Navigation currentPath={currentPath} onNavigate={handleNavigate} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
