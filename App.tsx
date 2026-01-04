import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
// Lazy load pages
const Home = React.lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const About = React.lazy(() => import('./pages/About'));
const BookingPage = React.lazy(() => import('./pages/Booking'));
const VisaAssessment = React.lazy(() => import('./pages/VisaAssessment').then(module => ({ default: module.VisaAssessment })));
const LivingInBangkok = React.lazy(() => import('./pages/LivingInBangkok'));
const NotFound = React.lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

import { StickyActionBar } from './components/StickyActionBar';
import { GlobalAtmosphere } from './components/GlobalAtmosphere';
import { Preloader } from './components/Preloader';


import { LanguageProvider } from './contexts/LanguageContext';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // Attempt to find the element immediately
      const attemptScroll = () => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };

      if (!attemptScroll()) {
        // If not found, retry every 100ms for up to 2 seconds
        const intervalId = setInterval(() => {
          if (attemptScroll()) {
            clearInterval(intervalId);
          }
        }, 100);

        // Safety timeout to clear interval after 2 seconds
        const timeoutId = setTimeout(() => {
          clearInterval(intervalId);
        }, 2000);

        return () => {
          clearInterval(intervalId);
          clearTimeout(timeoutId);
        };
      }
    }
  }, [pathname, hash]);

  return null;
};

// Loading fallback for Suspense
const PageLoader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
    <div className="w-12 h-12 border-t-2 border-muay-red rounded-full animate-spin"></div>
  </div>
);

const AppContent = () => {
  return (
    <div className="bg-transparent min-h-screen text-muay-bone selection:bg-muay-red selection:text-white overflow-x-hidden">
      <GlobalAtmosphere />
      <Preloader />
      <ScrollToTop />

      <Navbar />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/living-in-bangkok" element={<LivingInBangkok />} />
            <Route path="/visa-assessment" element={<VisaAssessment />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <StickyActionBar />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </Router>
  );
};

export default App;