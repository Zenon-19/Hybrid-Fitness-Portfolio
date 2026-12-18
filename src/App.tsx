import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import AboutView from './components/AboutView';
import CertificatesView from './components/CertificatesView';
import ContactView from './components/ContactView';
import EventsView from './components/EventsView';
import Footer from './components/Footer';
import GalleryView from './components/GalleryView';
import HomeView from './components/HomeView';
import Navbar from './components/Navbar';
import TrainingView from './components/TrainingView';
import type { PageId } from './data/portfolioData';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#0F100F]">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {currentPage === 'home' && <HomeView onNavigate={setCurrentPage} />}
            {currentPage === 'about' && <AboutView onNavigate={setCurrentPage} />}
            {currentPage === 'training' && <TrainingView />}
            {currentPage === 'events' && <EventsView onNavigate={setCurrentPage} />}
            {currentPage === 'certificates' && <CertificatesView />}
            {currentPage === 'gallery' && <GalleryView />}
            {currentPage === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
