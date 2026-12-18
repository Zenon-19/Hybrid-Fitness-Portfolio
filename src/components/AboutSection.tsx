import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ATHLETE_MEDIA, ATHLETE_PROFILE, type PageId } from '../data/portfolioData';

interface AboutSectionProps {
  onNavigate?: (page: PageId) => void;
  showCta?: boolean;
}

export default function AboutSection({ onNavigate, showCta = true }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-athlete-heading"
      className="border-t border-black/10 bg-[#F7F6F2] py-20 text-[#0F100F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Columns: Editorial Story */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
              02. About The Athlete
            </p>
            <h2
              id="about-athlete-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl lg:text-7xl"
            >
              Built Across Disciplines.
            </h2>

            <blockquote className="font-editorial-serif mt-7 border-t border-black/12 pt-6 text-2xl leading-snug italic text-[#1D1F1D] sm:text-3xl">
              &ldquo;{ATHLETE_PROFILE.philosophyQuote}&rdquo;
            </blockquote>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#555853]">
              {ATHLETE_PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-black/12 pt-8 sm:grid-cols-2">
              {ATHLETE_PROFILE.aboutHighlights.map((item) => (
                <div key={item.label} className="border border-black/10 bg-white p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#555853] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0F100F]">{item.value}</p>
                </div>
              ))}
            </div>

            {showCta && onNavigate && (
              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 bg-[#0F100F] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#1D1F1D]"
                >
                  Read Full Athlete Story
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>

          {/* Right 5 Columns: Supplied Athlete Training Photograph */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-black/12 bg-white p-3">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EDEBE5]">
                <img
                  src={ATHLETE_MEDIA.gymConditioning}
                  alt="Suraj Kanojiya conditioning session on studio floor"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-[11px] font-semibold tracking-[0.14em] text-[#555853] uppercase">
                <span>{ATHLETE_PROFILE.fullName} · Training Floor</span>
                <span>New Delhi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
