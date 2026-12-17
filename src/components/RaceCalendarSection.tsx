import { motion, useReducedMotion } from 'motion/react';
import { ATHLETIC_MILESTONES } from '../data/coachData';
import EventEmblemLogos from './EventEmblemLogos';

export default function RaceCalendarSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="race-calendar-heading"
      className="border-t border-black/10 bg-white py-20 text-[#090A0A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              05. Arenas &amp; Career Honours
            </p>
            <h2
              id="race-calendar-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              Arenas &amp; Career Honours.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B4E4B]">
            Hybrid race formats, alpine expeditions, and endurance benchmarks—grounded in more than
            a decade of state, national, and high-altitude milestones.
          </p>
        </div>

        {/* Endurance Arenas & Event Emblem Logos */}
        <EventEmblemLogos />

        {/* Athletic Results & Honours Timeline */}
        <div className="mt-16">
          <div className="border-b border-black/12 pb-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
              Career Honours &amp; Past Results (2013–2026)
            </h3>
          </div>

          <div className="divide-y divide-black/10">
            {ATHLETIC_MILESTONES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-baseline gap-4 lg:col-span-3">
                  <span className="font-display-athletic text-3xl text-[#090A0A] tabular-nums">
                    {item.year}
                  </span>
                  <span className="text-xs text-[#4B4E4B] tabular-nums">{item.dateLabel}</span>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#4B4E4B] uppercase">
                    {item.category} · {item.location}
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-[#090A0A]">{item.title}</h4>
                  <p className="mt-1 text-sm font-semibold text-[#171919]">{item.distinction}</p>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <p className="text-xs text-[#4B4E4B]">{item.organization}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
