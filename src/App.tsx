import React from 'react';
import { motion } from 'framer-motion';
import { EditorialBackdrop } from './components/EditorialBackdrop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { RouterProvider, useRouter } from './router/RouterContext';
import { HomePage } from './pages/HomePage';
import { PracticesHubPage, PracticeDetailPage } from './pages/PracticesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { EngagementPage } from './pages/EngagementPage';
import { CaseStudiesHubPage, CaseStudyDetailPage } from './pages/CaseStudiesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const PageSwitch: React.FC = () => {
  const { path } = useRouter();

  const renderPage = () => {
    if (path === '/') return <HomePage />;
    if (path === '/practices') return <PracticesHubPage />;
    if (path.startsWith('/practices/')) {
      return <PracticeDetailPage practiceId={path.replace('/practices/', '')} />;
    }
    if (path === '/industries') return <IndustriesPage />;
    if (path === '/engagement') return <EngagementPage />;
    if (path === '/work') return <CaseStudiesHubPage />;
    if (path.startsWith('/work/')) {
      return <CaseStudyDetailPage caseId={path.replace('/work/', '')} />;
    }
    if (path === '/about') return <AboutPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/privacy') return <LegalPage docType="privacy" />;
    if (path === '/terms') return <LegalPage docType="terms" />;
    return <HomePage />;
  };

  return (
    <motion.main
      key={path}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.14, ease: 'easeOut' }}
      className="min-h-[80vh]"
    >
      {renderPage()}
    </motion.main>
  );
};

export const App: React.FC = () => {
  return (
    <RouterProvider>
      <div className="relative min-h-screen bg-[#FAF9F6] text-[#0B132B]">
        <EditorialBackdrop />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">
            <PageSwitch />
          </div>
          <Footer />
        </div>
      </div>
    </RouterProvider>
  );
};

export default App;
