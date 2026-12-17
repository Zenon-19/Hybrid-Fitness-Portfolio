import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COACH_PROFILE, EDITORIAL_IMAGES, type PageId } from '../data/coachData';
import AchievementsCertificatesSection from './AchievementsCertificatesSection';
import ClientStoriesSlider from './ClientStoriesSlider';
import DisciplinesShowcase from './DisciplinesShowcase';
import JournalSection from './JournalSection';
import PerformanceSection, { type DisciplineTab } from './PerformanceSection';
import RaceCalendarSection from './RaceCalendarSection';
import TrainingOverviewSection from './TrainingOverviewSection';

interface HomeViewProps {
  onNavigate: (page: PageId, prefillService?: string, prefillNote?: string) => void;
  onExploreDiscipline: (discipline?: DisciplineTab) => void;
}

export default function HomeView({ onNavigate, onExploreDiscipline }: HomeViewProps) {
  const prefersReducedMotion = useReducedMotion();

  const scrollToPerformance = () => {
    const el = document.getElementById('performance-section');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      onNavigate('performance');
    }
  };

  return (
    <div className="bg-[#F7F6F2] text-[#090A0A]">
      {/* SECTION 01 — LIGHT EDITORIAL HERO */}
      <section className="editorial-grid-light border-b border-black/10 bg-[#F7F6F2] pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/12 pb-4 text-[11px] font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            <span>Hybrid Athlete · Strength × Endurance</span>
            <span>
              {COACH_PROFILE.fullName} · {COACH_PROFILE.locationShort}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <h1 className="font-display-athletic text-6xl leading-[0.88] text-[#090A0A] uppercase sm:text-8xl lg:text-[94px]">
                  Built For Hybrid Training.
                </h1>

                <p className="mt-6 max-w-xl text-lg font-semibold tracking-tight text-[#171919] sm:text-xl">
                  Heavy Strength Meets Relentless Engine. HYROX · Running · Conditioning.
                </p>

                <p className="font-editorial-serif mt-3 max-w-xl text-2xl italic text-[#4B4E4B]">
                  &ldquo;{COACH_PROFILE.philosophyQuote}&rdquo;
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-2 bg-[#090A0A] px-7 py-4 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
                  >
                    Explore Hybrid Journey
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToPerformance}
                    className="inline-flex items-center gap-2 border border-black/25 bg-white px-7 py-4 text-xs font-bold tracking-[0.14em] text-[#090A0A] uppercase transition-colors hover:border-black hover:bg-[#C5F36A]"
                  >
                    View Performance
                  </button>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/12 pt-5">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold tracking-[0.14em] text-[#4B4E4B] uppercase">
                  <span>PT &amp; Sports Nutrition Certified</span>
                  <span>Delhi Olympic Gold 2015</span>
                  <span>Everest Base Camp 5,364m</span>
                </div>

                <button
                  type="button"
                  onClick={scrollToPerformance}
                  aria-label="Scroll to performance metrics"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#090A0A] uppercase hover:text-[#4B4E4B]"
                >
                  Scroll
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-black/12 bg-white lg:aspect-auto lg:h-full lg:min-h-[520px]">
                <img
                  src={EDITORIAL_IMAGES.heroRunner}
                  alt="Suraj Kanojiya hybrid endurance athlete running at dawn"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0A]/65 via-transparent to-transparent"
                />
                <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between p-6 text-white">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5F36A] uppercase">
                      Hybrid Training System
                    </p>
                    <p className="font-display-athletic mt-1 text-3xl uppercase">
                      Strength · HYROX · Run · Engine
                    </p>
                  </div>
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase tabular-nums">
                    New Delhi
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ATHLETE INTRODUCTION */}
      <section
        aria-labelledby="intro-heading"
        className="border-t border-black/10 bg-white py-20 text-[#090A0A] sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              02. Athlete Dossier
            </p>
            <h2
              id="intro-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              The Journey Is The Achievement.
            </h2>

            <blockquote className="font-editorial-serif mt-7 border-t border-black/15 pt-6 text-2xl leading-snug italic text-[#171919] sm:text-3xl">
              &ldquo;{COACH_PROFILE.philosophyQuote}&rdquo;
            </blockquote>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#4B4E4B]">
              <p>{COACH_PROFILE.aboutIntroLead}</p>
              <p>{COACH_PROFILE.aboutIntroBody}</p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-6 border-t border-black/12 pt-7 text-xs sm:grid-cols-3">
              <div>
                <p className="font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">Focus</p>
                <p className="mt-1 font-semibold text-[#090A0A]">Hybrid Strength · HYROX · Run</p>
              </div>
              <div>
                <p className="font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                  Credentials
                </p>
                <p className="mt-1 font-semibold text-[#090A0A]">Certified PT &amp; Sports Nutrition</p>
              </div>
              <div>
                <p className="font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">Base</p>
                <p className="mt-1 font-semibold text-[#090A0A]">New Delhi, India</p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 bg-[#090A0A] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
              >
                Full Biography &amp; Certificates
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden border border-black/12 bg-[#EDEBE5]">
              <img
                src={EDITORIAL_IMAGES.athletePortrait}
                alt={`${COACH_PROFILE.fullName} monochrome athlete portrait`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top grayscale contrast-115"
              />
              <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between bg-gradient-to-t from-[#090A0A]/85 via-[#090A0A]/40 to-transparent p-6 text-white">
                <div>
                  <p className="font-display-athletic text-2xl tracking-wide uppercase">
                    {COACH_PROFILE.fullName}
                  </p>
                  <p className="text-[11px] tracking-[0.18em] text-[#C5F36A] uppercase">
                    Hybrid Athlete &amp; Performance Coach
                  </p>
                </div>
                <span className="text-xs tracking-[0.16em] text-[#EDEBE5] uppercase tabular-nums">
                  15+ Yrs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — PERFORMANCE */}
      <PerformanceSection />

      {/* SECTION 04 — HYBRID ARCHITECTURE */}
      <DisciplinesShowcase
        onExploreDiscipline={(_page, discipline) => onExploreDiscipline(discipline)}
      />

      {/* SECTION 05 — ARENAS & CAREER HONOURS */}
      <RaceCalendarSection />

      {/* SECTION 05B — VERIFIED ACHIEVEMENTS & CERTIFICATES */}
      <AchievementsCertificatesSection surface="stone" />

      {/* SECTION 06 — HYBRID TRAINING */}
      <TrainingOverviewSection onNavigate={onNavigate} />

      {/* SECTION 07 — CLIENT TRANSFORMATIONS SLIDER */}
      <ClientStoriesSlider onEnquire={onNavigate} />

      {/* SECTION 08 — JOURNAL */}
      <JournalSection onNavigate={onNavigate} />
    </div>
  );
}
