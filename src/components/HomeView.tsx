import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ATHLETE_MEDIA, ATHLETE_PROFILE, type PageId } from '../data/portfolioData';
import AboutSection from './AboutSection';
import CertificatesSection from './CertificatesSection';
import ContactSection from './ContactSection';
import EventsExperiencesSection from './EventsExperiencesSection';
import GallerySection from './GallerySection';
import HybridTrainingSection from './HybridTrainingSection';
import MovingLogoStrip from './MovingLogoStrip';
import MovingTestimonialsSection from './MovingTestimonialsSection';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-[#F7F6F2] text-[#0F100F]">
      {/* A. HERO SECTION */}
      <section className="editorial-grid-light border-b border-black/10 bg-[#F7F6F2] pt-24 pb-14 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/12 pb-4 text-[11px] font-semibold tracking-[0.18em] text-[#555853] uppercase">
            <span>{ATHLETE_PROFILE.identityLine}</span>
            <span>New Delhi, India</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#4F6328] uppercase">
                  {ATHLETE_PROFILE.fullName}
                </p>

                <h1 className="font-display-athletic mt-3 text-6xl leading-[0.88] text-[#0F100F] uppercase sm:text-8xl lg:text-[96px]">
                  {ATHLETE_PROFILE.heroHeadline}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#555853] sm:text-lg">
                  {ATHLETE_PROFILE.heroIntro}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex min-h-[48px] items-center gap-2 bg-[#0F100F] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#1D1F1D]"
                  >
                    Explore My Journey
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="inline-flex min-h-[48px] items-center gap-2 border border-black/25 bg-white px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0F100F] uppercase transition-colors hover:border-black hover:bg-[#EDEBE5]"
                  >
                    View Events
                  </button>
                </div>
              </div>

              <p className="font-editorial-serif mt-12 border-t border-black/12 pt-5 text-2xl italic text-[#1D1F1D]">
                &ldquo;{ATHLETE_PROFILE.philosophyQuote}&rdquo;
              </p>
            </motion.div>

            {/* Right Column: Athlete's Actual Supplied Photograph */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <div className="h-full border border-black/12 bg-white p-3">
                <div className="relative aspect-[3/4] h-full min-h-[420px] overflow-hidden bg-[#EDEBE5] lg:aspect-auto">
                  <img
                    src={ATHLETE_MEDIA.portraitOutdoor}
                    alt="Suraj Kanojiya — Hybrid Athlete outdoors in New Delhi"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. MOVING SPORTS / EXPERIENCE LOGO STRIP */}
      <MovingLogoStrip />

      {/* C. ABOUT THE ATHLETE */}
      <AboutSection onNavigate={onNavigate} />

      {/* D. HYBRID TRAINING */}
      <HybridTrainingSection />

      {/* E. EVENTS & EXPERIENCES */}
      <EventsExperiencesSection onNavigate={onNavigate} />

      {/* F. CERTIFICATES & ACHIEVEMENTS */}
      <CertificatesSection surface="white" />

      {/* G. MOVING TESTIMONIALS / REFLECTIONS */}
      <MovingTestimonialsSection />

      {/* H. PHOTOGRAPHY / ATHLETE GALLERY */}
      <GallerySection />

      {/* I. CONTACT SECTION */}
      <ContactSection />
    </div>
  );
}
