import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { JOURNAL_DISPATCHES, type JournalEntry, type PageId } from '../data/coachData';

interface JournalSectionProps {
  onNavigate?: (page: PageId) => void;
  showViewAllButton?: boolean;
}

export default function JournalSection({
  onNavigate,
  showViewAllButton = true,
}: JournalSectionProps) {
  const [activeArticle, setActiveArticle] = useState<JournalEntry | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="journal-heading"
      className="editorial-grid-bone border-t border-black/10 bg-[#EDEBE5] py-20 text-[#090A0A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              07. Editorial Dispatches
            </p>
            <h2
              id="journal-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              Behind The Performance.
            </h2>
          </div>

          {showViewAllButton && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('journal')}
              className="inline-flex shrink-0 items-center gap-2 border border-black/25 bg-white px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#090A0A] uppercase transition-colors hover:bg-[#090A0A] hover:text-[#C5F36A]"
            >
              Read Full Journal
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {JOURNAL_DISPATCHES.map((entry, idx) => {
            const isLead = idx === 0;
            return (
              <motion.article
                key={entry.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.18) }}
                className={`group flex flex-col border border-black/12 bg-white ${
                  isLead ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-6'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#EDEBE5] ${
                    isLead ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={entry.imageSrc}
                    alt={entry.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                      entry.monochrome ? 'grayscale contrast-115' : ''
                    }`}
                  />
                </div>

                <div
                  className={`flex flex-col justify-between p-7 sm:p-9 ${
                    isLead ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      <span>{entry.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.readTime}</span>
                    </div>

                    <h3 className="font-display-athletic mt-4 text-3xl leading-[0.98] text-[#090A0A] uppercase sm:text-4xl">
                      {entry.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#4B4E4B] sm:text-base">
                      {entry.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-black/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(entry)}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#090A0A] uppercase transition-colors hover:text-[#4B4E4B]"
                    >
                      Read Dispatch
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Article Reader Overlay */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={activeArticle.title}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-black/15 bg-white text-[#090A0A] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/12 bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-sm">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                  {activeArticle.category} · {activeArticle.dateLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close journal dispatch"
                  className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#090A0A] hover:bg-[#090A0A] hover:text-[#C5F36A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EDEBE5]">
                <img
                  src={activeArticle.imageSrc}
                  alt={activeArticle.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${
                    activeArticle.monochrome ? 'grayscale contrast-115' : ''
                  }`}
                />
              </div>

              <div className="p-7 sm:p-10">
                <h3 className="font-display-athletic text-4xl leading-none text-[#090A0A] uppercase sm:text-5xl">
                  {activeArticle.title}
                </h3>
                <p className="font-editorial-serif mt-4 text-xl leading-relaxed italic text-[#4B4E4B]">
                  {activeArticle.excerpt}
                </p>

                <div className="mt-6 space-y-4 border-t border-black/12 pt-6 text-base leading-relaxed text-[#171919]">
                  {activeArticle.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
