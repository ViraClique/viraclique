import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Solutions from './components/Solutions';
import Cases from './components/Cases';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { useScrollReveal } from './hooks/useScrollReveal';
import PortfolioPage from './pages/PortfolioPage';
import PortfolioCasePage from './pages/PortfolioCasePage';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <About />
      <Solutions />
      <Cases />
      <FinalCta />
    </>
  );
}

export default function App() {
  const location = useLocation();

  useScrollReveal(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<PortfolioCasePage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
