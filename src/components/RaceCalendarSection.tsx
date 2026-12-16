import { motion, useReducedMotion } from 'motion/react';
import { ATHLETIC_MILESTONES, UPCOMING_RACES } from '../data/coachData';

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
              05. Competitions &amp; Career Honours
            </p>
            <h2
              id="race-calendar-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              The Next Finish Line.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B4E4B]">
            2026–2027 regional endurance starts alongside more than a decade of state, national, and
            high-altitude milestones.
          </p>
        </div>

        {/* Upcoming Competitions Calendar */}
        <div className="mt-12">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
              Upcoming Calendar · 2026–2027 Season
            </h3>
            <span className="text-xs font-medium text-[#4B4E4B] tabular-nums">
              {UPCOMING_RACES.length} Scheduled Events
            </span>
          </div>

          <div className="divide-y divide-black/10 border-t border-b border-black/15 bg-[#F7F6F2]">
            {UPCOMING_RACES.map((race) => (
              <div
                key={race.id}
                className="grid grid-cols-1 gap-4 px-5 py-6 md:grid-cols-12 md:items-center"
              >
                <div className="text-xs font-bold tracking-[0.12em] text-[#090A0A] uppercase tabular-nums md:col-span-2">
                  {race.date}
                </div>
                <div className="md:col-span-5">
                  <h4 className="font-display-athletic text-2xl tracking-wide text-[#090A0A] uppercase">
                    {race.eventName}
                  </h4>
                  <p className="mt-1 text-xs text-[#4B4E4B]">{race.targetNote}</p>
                </div>
                <div className="text-sm font-medium text-[#171919] md:col-span-3">
                  {race.location}
                </div>
                <div className="flex items-center justify-between gap-3 text-xs uppercase md:col-span-2 md:justify-end">
                  <span className="font-medium text-[#4B4E4B]">{race.category}</span>
                  <span
                    className={`px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                      race.status === 'Registered'
                        ? 'bg-[#C5F36A] text-[#090A0A]'
                        : 'border border-black/20 bg-white text-[#090A0A]'
                    }`}
                  >
                    {race.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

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
