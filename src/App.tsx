import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import AboutView from './components/AboutView';
import AchievementsView from './components/AchievementsView';
import CertificateModal from './components/CertificateModal';
import CertificationsGallery from './components/CertificationsGallery';
import CoachingView from './components/CoachingView';
import CoachStudioDrawer from './components/CoachStudioDrawer';
import ContactView from './components/ContactView';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import Navbar from './components/Navbar';
import { StudioProvider } from './context/StudioContext';
import {
  VERIFIED_CERTIFICATES,
  type CertificateItem,
  type PageId,
} from './data/coachData';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'achievements',
  'coaching',
  'certifications',
  'contact',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [prefilledNote, setPrefilledNote] = useState<string | undefined>(undefined);
  const [inspectedCertificate, setInspectedCertificate] = useState<CertificateItem | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Listen for Case A Google Maps Platform quota exhaustion event across component boundaries
  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      } else if (!window.location.hash) {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, prefill?: string, note?: string) => {
    if (page === 'contact') {
      setPrefilledService(prefill);
      setPrefilledNote(note);
    }
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'home' ? '#home' : `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <StudioProvider>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col bg-white text-[#111312]">
          {quotaExceeded && (
            <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-amber-950 underline hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Navbar activePage={activePage} onNavigate={handleNavigate} />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePage === 'home' && (
                  <HomeView
                    onNavigate={handleNavigate}
                    onInspectCertificate={setInspectedCertificate}
                  />
                )}
                {activePage === 'about' && <AboutView onNavigate={handleNavigate} />}
                {activePage === 'achievements' && (
                  <AchievementsView
                    onInspectCertificate={setInspectedCertificate}
                    onNavigate={handleNavigate}
                  />
                )}
                {activePage === 'coaching' && <CoachingView onNavigate={handleNavigate} />}
                {activePage === 'certifications' && (
                  <CertificationsGallery onInspectCertificate={setInspectedCertificate} />
                )}
                {activePage === 'contact' && (
                  <ContactView
                    prefilledService={prefilledService}
                    prefilledNote={prefilledNote}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer onNavigate={handleNavigate} />

          <CertificateModal
            certificate={inspectedCertificate}
            allCertificates={VERIFIED_CERTIFICATES}
            onClose={() => setInspectedCertificate(null)}
            onSelectCertificate={setInspectedCertificate}
          />

          <CoachStudioDrawer />
        </div>
      </MotionConfig>
    </StudioProvider>
  );
}
