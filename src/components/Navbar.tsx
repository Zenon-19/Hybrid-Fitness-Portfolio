import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { COACH_PROFILE, type PageId } from '../data/coachData';
import BrandMark from './BrandMark';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const DESKTOP_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'performance', label: 'Performance' },
  { id: 'racing', label: 'Racing' },
  { id: 'training', label: 'Training' },
  { id: 'journal', label: 'Journal' },
];

const MOBILE_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  ...DESKTOP_NAV_ITEMS,
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-black/10 bg-[#F7F6F2]/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 items-center gap-3 text-left whitespace-nowrap"
        >
          <BrandMark size="sm" />
          <span className="font-display-athletic text-2xl tracking-[0.04em] text-[#090A0A] uppercase">
            {COACH_PROFILE.fullName}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative shrink-0 py-2 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                  active ? 'text-[#090A0A]' : 'text-[#4B4E4B] hover:text-[#090A0A]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#090A0A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden shrink-0 px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors sm:inline-flex ${
              currentPage === 'contact'
                ? 'bg-[#C5F36A] text-[#090A0A]'
                : 'bg-[#090A0A] text-[#C5F36A] hover:bg-[#171919]'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-black/15 bg-white text-[#090A0A] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#F7F6F2] px-6 py-8 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="divide-y divide-black/10 border-t border-b border-black/10"
            >
              {MOBILE_NAV_ITEMS.map((item, idx) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`flex min-h-[54px] w-full items-center justify-between py-3 text-left transition-colors ${
                      active ? 'text-[#090A0A]' : 'text-[#4B4E4B]'
                    }`}
                  >
                    <span className="font-display-athletic text-3xl tracking-wide uppercase">
                      {item.label}
                    </span>
                    <span className="text-xs tracking-[0.2em] text-[#4B4E4B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-8">
              <p className="font-editorial-serif text-xl italic text-[#4B4E4B]">
                &ldquo;{COACH_PROFILE.philosophyQuote}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-[#090A0A] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-[#C5F36A] uppercase"
              >
                Contact &amp; Coaching Enquiry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
