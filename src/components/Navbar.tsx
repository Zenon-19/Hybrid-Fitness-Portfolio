import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';
import type { PageId } from '../data/coachData';
import BrandMark from './BrandMark';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, prefillService?: string, prefillNote?: string) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'coaching', label: 'Coaching' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line brand lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap transition-opacity hover:opacity-85"
        >
          <BrandMark size="sm" />
          <span className="font-athletic text-xl font-extrabold tracking-[0.14em] text-[#111312] uppercase sm:text-2xl">
            Suraj Kanojiya
          </span>
        </button>

        {/* Zone 2: Single-row concise navigation with smooth animated underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative shrink-0 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#111312]' : 'text-[#525C4F] hover:text-[#111312]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 bg-[#111312]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Sharp primary CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden shrink-0 items-center gap-1.5 bg-[#C8F31D] px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312] whitespace-nowrap sm:inline-flex"
          >
            Book a Session
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-black/15 text-[#111312] transition-colors hover:border-black lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked elevation hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#2D4A22]"
      />

      {mobileOpen && (
        <div className="border-t border-black/10 bg-white px-4 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between border-b border-black/8 py-3 text-left text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                    isActive ? 'text-[#111312]' : 'text-[#525C4F] hover:text-[#111312]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-mono text-[10px] font-bold text-[#2D4A22]">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#C8F31D] px-4 py-3 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312]"
            >
              Book a Session
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
