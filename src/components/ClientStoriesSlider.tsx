import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState, type KeyboardEvent } from 'react';
import {
  CLIENT_SUCCESS_STORIES,
  type ClientSuccessStory,
  type PageId,
} from '../data/coachData';

interface ClientStoriesSliderProps {
  onEnquire?: (page: PageId, prefillService?: string, prefillNote?: string) => void;
}

type StoryFilter = 'all' | 'running' | 'triathlon';

const FILTER_OPTIONS: { id: StoryFilter; label: string }[] = [
  { id: 'all', label: 'All Stories' },
  { id: 'running', label: 'Marathon & Running' },
  { id: 'triathlon', label: 'Triathlon' },
];

export default function ClientStoriesSlider({ onEnquire }: ClientStoriesSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<StoryFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const visibleStories = useMemo<ClientSuccessStory[]>(() => {
    if (filter === 'running') {
      return CLIENT_SUCCESS_STORIES.filter(
        (story) => story.category === 'Marathon' || story.category === 'Running & Strength',
      );
    }
    if (filter === 'triathlon') {
      return CLIENT_SUCCESS_STORIES.filter((story) => story.category === 'Triathlon');
    }
    return CLIENT_SUCCESS_STORIES;
  }, [filter]);

  const safeIndex = activeIndex < visibleStories.length ? activeIndex : 0;
  const activeStory = visibleStories[safeIndex] ?? CLIENT_SUCCESS_STORIES[0];

  const handleFilterChange = (nextFilter: StoryFilter) => {
    setFilter(nextFilter);
    setDirection(1);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + visibleStories.length) % visibleStories.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % visibleStories.length);
  };

  const handleJump = (targetIndex: number) => {
    setDirection(targetIndex >= safeIndex ? 1 : -1);
    setActiveIndex(targetIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const formattedCounter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    visibleStories.length,
  ).padStart(2, '0')}`;

  return (
    <section
      aria-labelledby="client-transformations-heading"
      className="border-t border-black/10 bg-white py-20 text-[#090A0A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter & Arrow Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              Client Transformations · Athlete Proof
            </p>
            <h2
              id="client-transformations-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              Proven Across Distances.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4B4E4B] sm:text-base">
              Real personal bests, negative-split marathon finishes, and triathlon debuts built under
              Suraj&apos;s hybrid coaching methodology.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div role="tablist" aria-label="Filter transformations by discipline" className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(option.id)}
                    className={`min-h-[44px] shrink-0 whitespace-nowrap border px-4 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                      isActive
                        ? 'border-[#090A0A] bg-[#090A0A] text-[#C5F36A]'
                        : 'border-black/20 bg-[#F7F6F2] text-[#090A0A] hover:border-black hover:bg-[#EDEBE5]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Slider Frame */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Client transformation stories slider"
          className="mt-10 border border-black/15 bg-[#F7F6F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090A0A]"
        >
          {/* Top Bar: Discipline Metadata + Counter + Prev/Next Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/12 bg-white px-6 py-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
              <span className="text-[#090A0A]">{activeStory.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStory.timeframe}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStory.eventTitle}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-display-athletic text-2xl leading-none text-[#090A0A] tabular-nums">
                {formattedCounter}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous client transformation"
                  className="inline-flex h-11 w-11 items-center justify-center border border-black/20 bg-[#F7F6F2] text-[#090A0A] transition-colors hover:border-black hover:bg-[#090A0A] hover:text-[#C5F36A]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next client transformation"
                  className="inline-flex h-11 w-11 items-center justify-center border border-black/20 bg-[#F7F6F2] text-[#090A0A] transition-colors hover:border-black hover:bg-[#090A0A] hover:text-[#C5F36A]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Animated Slide Content */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeStory.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -20 }
              }
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left 5 Columns: Athlete Identity, Primary Benchmark & Before/After Delta */}
              <div className="flex flex-col justify-between border-b border-black/12 bg-white p-7 sm:p-9 lg:col-span-5 lg:border-r lg:border-b-0">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase tabular-nums">
                    Case {activeStory.index} · {activeStory.roleAndCity}
                  </p>
                  <h3 className="font-display-athletic mt-2 text-4xl leading-none text-[#090A0A] uppercase sm:text-5xl">
                    {activeStory.clientName}
                  </h3>

                  {/* Obsidian Primary Metric Tile */}
                  <div className="mt-6 bg-[#090A0A] p-6 text-white">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#A4A49C] uppercase">
                      {activeStory.primaryMetricLabel}
                    </p>
                    <p className="font-display-athletic mt-2 text-5xl leading-none text-[#C5F36A] tabular-nums sm:text-6xl">
                      {activeStory.primaryMetricValue}
                    </p>
                  </div>
                </div>

                {/* Before vs Verified Outcome Hairline Breakdown */}
                <div className="mt-7 divide-y divide-black/12 border-t border-black/12">
                  <div className="py-4">
                    <p className="text-[11px] font-bold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      Starting Point
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B4E4B]">
                      {activeStory.startingBaseline}
                    </p>
                  </div>
                  <div className="pt-4">
                    <p className="text-[11px] font-bold tracking-[0.16em] text-[#090A0A] uppercase">
                      Achieved Outcome
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#090A0A]">
                      {activeStory.achievedOutcome}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 7 Columns: Editorial Quote, Split Telemetry & CTA */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-0.5 text-[#090A0A]" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((starIndex) => (
                        <Star
                          key={starIndex}
                          className="h-3.5 w-3.5 fill-[#090A0A] text-[#090A0A]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      Verified Coaching Result
                    </span>
                  </div>

                  <blockquote className="font-editorial-serif mt-6 text-2xl leading-snug italic text-[#090A0A] sm:text-3xl">
                    &ldquo;{activeStory.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border border-black/12 bg-white p-5">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                        {activeStory.secondaryMetricLabel}
                      </p>
                      <p className="font-display-athletic mt-2 text-4xl leading-none text-[#090A0A] tabular-nums">
                        {activeStory.secondaryMetricValue}
                      </p>
                      <p className="mt-2 text-xs text-[#4B4E4B]">
                        {activeStory.secondaryMetricNote}
                      </p>
                    </div>

                    <div className="border border-black/12 bg-white p-5">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                        Coaching Track
                      </p>
                      <p className="mt-2 text-base font-bold leading-snug text-[#090A0A]">
                        {activeStory.coachingTrack}
                      </p>
                      <p className="mt-2 text-xs text-[#4B4E4B]">{activeStory.timeframe}</p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-black/12 pt-6">
                    {onEnquire ? (
                      <button
                        type="button"
                        onClick={() =>
                          onEnquire(
                            'contact',
                            activeStory.coachingTrack,
                            `Inspired by ${activeStory.clientName}'s ${activeStory.eventTitle} transformation (${activeStory.primaryMetricValue}). Looking to start a structured coaching block.`,
                          )
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#090A0A] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
                      >
                        Start Your Training Block
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#4B4E4B] uppercase">
                        1-on-1 &amp; Remote Coaching · New Delhi
                      </span>
                    )}

                    {/* Direct Story Index Switcher */}
                    <div className="flex flex-wrap items-center gap-1.5" aria-label="Jump to story">
                      {visibleStories.map((story, idx) => {
                        const isSelected = idx === safeIndex;
                        return (
                          <button
                            key={story.id}
                            type="button"
                            onClick={() => handleJump(idx)}
                            aria-label={`View transformation ${story.index}: ${story.clientName}`}
                            aria-current={isSelected ? 'true' : undefined}
                            className={`h-9 min-w-[36px] px-2 text-xs font-bold tabular-nums transition-colors ${
                              isSelected
                                ? 'bg-[#090A0A] text-[#C5F36A]'
                                : 'border border-black/15 bg-white text-[#4B4E4B] hover:border-black hover:text-[#090A0A]'
                            }`}
                          >
                            {story.index}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
