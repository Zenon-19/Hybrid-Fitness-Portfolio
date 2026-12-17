import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { THREE_DISCIPLINE_EDITORIALS, type PageId } from '../data/coachData';
import type { DisciplineTab } from './PerformanceSection';

interface DisciplinesShowcaseProps {
  onExploreDiscipline: (page: PageId, discipline?: DisciplineTab) => void;
}

export default function DisciplinesShowcase({ onExploreDiscipline }: DisciplinesShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="disciplines-heading"
      className="border-t border-black/10 bg-[#EDEBE5] py-20 text-[#090A0A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              04. Hybrid Training Architecture
            </p>
            <h2
              id="disciplines-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              Hybrid First. Built To Last.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B4E4B]">
            Structural barbell strength and metabolic conditioning lead every week—supported by
            compromised running and low-impact aerobic modalities rather than isolated single-sport
            volume.
          </p>
        </div>

        <div className="mt-12 space-y-16 sm:space-y-24">
          {THREE_DISCIPLINE_EDITORIALS.map((block, index) => (
            <motion.article
              key={block.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.18) }}
              className="group border-b border-black/12 pb-14 last:border-b-0 last:pb-0"
            >
              <div className="overflow-hidden bg-white">
                <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden">
                  <img
                    src={block.imageSrc}
                    alt={block.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#090A0A]/80 via-[#090A0A]/20 to-transparent"
                  />
                  <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-10">
                    <div>
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#C5F36A] uppercase tabular-nums">
                        Discipline {block.index}
                      </span>
                      <h3 className="font-display-athletic mt-1 text-5xl leading-none text-white uppercase sm:text-7xl">
                        {block.title}
                      </h3>
                    </div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#EDEBE5] uppercase">
                      {block.summaryMetric}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                    {block.tagline}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#171919] sm:text-lg">
                    {block.description}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-black/12 pt-4 text-xs font-medium text-[#4B4E4B] lg:col-span-4 lg:border-t-0 lg:pt-0">
                  {block.focusSpecs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center justify-between border-b border-black/10 pb-2"
                    >
                      <span>{spec}</span>
                      <span className="text-[#090A0A]">—</span>
                    </li>
                  ))}
                </ul>

                <div className="flex lg:col-span-2 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onExploreDiscipline('performance', block.id)}
                    className="inline-flex shrink-0 items-center gap-2 bg-[#090A0A] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase whitespace-nowrap transition-colors hover:bg-[#171919]"
                  >
                    View Data
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
