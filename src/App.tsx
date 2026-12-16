import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import JournalView from './components/JournalView';
import Navbar from './components/Navbar';
import type { DisciplineTab } from './components/PerformanceSection';
import PerformanceView from './components/PerformanceView';
import RacingView from './components/RacingView';
import TrainingView from './components/TrainingView';
import type { PageId } from './data/coachData';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineTab>('running');
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [prefilledNote, setPrefilledNote] = useState<string | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const handleNavigate = (page: PageId, service?: string, note?: string) => {
    setPrefilledService(service);
    setPrefilledNote(note);
    setCurrentPage(page);
  };

  const handleExploreDiscipline = (discipline?: DisciplineTab) => {
    if (discipline) {
      setSelectedDiscipline(discipline);
    }
    setCurrentPage('performance');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#090A0A]">
      <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {currentPage === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onExploreDiscipline={handleExploreDiscipline}
              />
            )}

            {currentPage === 'about' && (
              <AboutView onNavigate={(page) => handleNavigate(page)} />
            )}

            {currentPage === 'performance' && (
              <PerformanceView
                initialDiscipline={selectedDiscipline}
                onSelectDiscipline={(d) => {
                  if (d) setSelectedDiscipline(d);
                }}
              />
            )}

            {currentPage === 'racing' && <RacingView />}

            {currentPage === 'training' && <TrainingView onNavigate={handleNavigate} />}

            {currentPage === 'journal' && <JournalView />}

            {currentPage === 'contact' && (
              <ContactView
                prefilledService={prefilledService}
                prefilledNote={prefilledNote}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}

export default App;
