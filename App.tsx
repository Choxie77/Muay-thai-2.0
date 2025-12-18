import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import About from './pages/About';
import BookingPage from './pages/Booking';
import { VisaAssessment } from './pages/VisaAssessment';
import LivingInBangkok from './pages/LivingInBangkok';
import { NotFound } from './pages/NotFound';
import { StickyActionBar } from './components/StickyActionBar';
import { GlobalAtmosphere } from './components/GlobalAtmosphere';
import { Preloader } from './components/Preloader';


import { LanguageProvider } from './contexts/LanguageContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent = () => {
  return (
    <div className="bg-transparent min-h-screen text-muay-bone selection:bg-muay-red selection:text-white overflow-x-hidden">
      <GlobalAtmosphere />
      <Preloader />
      <ScrollToTop />

      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/living-in-bangkok" element={<LivingInBangkok />} />
          <Route path="/visa-eligibility" element={<VisaAssessment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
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