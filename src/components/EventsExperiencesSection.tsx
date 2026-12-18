import { FileCheck2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  EVENTS_AND_EXPERIENCES,
  type EventExperienceItem,
  type PageId,
} from '../data/portfolioData';

interface EventsExperiencesSectionProps {
  onNavigate?: (page: PageId) => void;
}

type StatusFilter = 'all' | 'completed' | 'ambitions';

const FILTER_TABS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All Entries' },
  { id: 'completed', label: 'Completed & Verified' },
  { id: 'ambitions', label: 'Future Ambitions' },
];

export default function EventsExperiencesSection({ onNavigate }: EventsExperiencesSectionProps) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const completedEvents = useMemo(
    () => EVENTS_AND_EXPERIENCES.filter((item) => item.status === 'Completed & Verified'),
    []
  );

  const ambitionEvents = useMemo(
    () => EVENTS_AND_EXPERIENCES.filter((item) => item.status === 'Future Ambition'),
    []
  );

  const showCompleted = filter === 'all' || filter === 'completed';
  const showAmbitions = filter === 'all' || filter === 'ambitions';

  const renderEventRow = (item: EventExperienceItem, index: number) => {
    const isCompleted = item.status === 'Completed & Verified';
    return (
      <motion.article
        key={item.id}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.26, delay: Math.min(index * 0.04, 0.16) }}
        className="grid grid-cols-1 gap-6 py-7 lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-2">
          <div className="aspect-[4/3] overflow-hidden border border-black/12 bg-white p-1.5">
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`h-full w-full ${
                item.imageSrc.includes('/certificates/') ? 'object-contain bg-[#EDEBE5]' : 'object-cover'
              }`}
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.14em] text-[#555853] uppercase">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span className={isCompleted ? 'text-[#4F6328]' : 'text-[#555853]'}>
              {item.status}
            </span>
          </div>

          <h3 className="font-display-athletic mt-2 text-3xl leading-none text-[#0F100F] uppercase">
            {item.title}
          </h3>

          <p className="mt-2 text-sm font-semibold text-[#1D1F1D]">{item.formatOrDistance}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#555853]">{item.reflection}</p>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 lg:col-span-4 lg:items-end lg:text-right">
          <p className="text-xs font-medium text-[#555853]">{item.location}</p>
          {item.certificateId && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('certificates')}
              className="inline-flex items-center gap-1.5 border border-black/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-[#0F100F] uppercase transition-colors hover:bg-[#0F100F] hover:text-[#C5F36A]"
            >
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              View Proof
            </button>
          )}
        </div>
      </motion.article>
    );
  };

  return (
    <section
      aria-labelledby="events-experiences-heading"
      className="editorial-grid-light border-t border-black/10 bg-[#F7F6F2] py-20 text-[#0F100F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
              04. Events &amp; Experiences
            </p>
            <h2
              id="events-experiences-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl lg:text-7xl"
            >
              Verified Past &amp; Future Horizons.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#555853] sm:text-base">
              Completed expeditions and sanctioned championships backed by original certificates,
              clearly separated from ongoing endurance and hybrid event ambitions.
            </p>
          </div>

          <div role="tablist" aria-label="Filter events by status" className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] shrink-0 border px-4 py-2.5 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#0F100F] bg-[#0F100F] text-[#C5F36A]'
                      : 'border-black/20 bg-white text-[#0F100F] hover:border-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Completed & Verified Group */}
        {showCompleted && (
          <div className="mt-12">
            <div className="flex items-center justify-between border-b border-black/12 pb-3">
              <h3 className="text-xs font-bold tracking-[0.18em] text-[#0F100F] uppercase">
                Completed &amp; Documented Events
              </h3>
              <span className="text-xs font-medium text-[#555853] tabular-nums">
                {completedEvents.length} Verified Records
              </span>
            </div>
            <div className="divide-y divide-black/12 border-b border-black/12">
              {completedEvents.map((item, idx) => renderEventRow(item, idx))}
            </div>
          </div>
        )}

        {/* Future Ambitions Group */}
        {showAmbitions && (
          <div className="mt-14">
            <div className="flex items-center justify-between border-b border-black/12 pb-3">
              <h3 className="text-xs font-bold tracking-[0.18em] text-[#555853] uppercase">
                Future Ambitions &amp; Endurance Goals
              </h3>
              <span className="text-xs font-medium text-[#555853]">
                In Preparation · Not Yet Completed
              </span>
            </div>
            <div className="divide-y divide-black/12 border-b border-black/12">
              {ambitionEvents.map((item, idx) => renderEventRow(item, idx))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
