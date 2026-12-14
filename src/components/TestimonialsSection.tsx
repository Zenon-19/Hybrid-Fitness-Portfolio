import {
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import { useStudio } from '../context/StudioContext';

const AUTOPLAY_INTERVAL_MS = 6500;

function StarRatingRow({
  rating,
  size = 'md',
}: {
  rating: number;
  size?: 'sm' | 'md';
}) {
  const safeRating = Math.min(5, Math.max(1, Math.round(rating)));
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Rated ${safeRating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = starIndex <= safeRating;
        return (
          <Star
            key={starIndex}
            className={`${iconClass} ${
              filled ? 'fill-[#D97706] text-[#D97706]' : 'text-black/15'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export default function TestimonialsSection() {
  const { studio, openStudioManager } = useStudio();
  const prefersReducedMotion = useReducedMotion();
  const testimonials = studio.testimonials;

  const [selectedProgram, setSelectedProgram] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHoverPaused, setIsHoverPaused] = useState<boolean>(false);

  const programs = useMemo(() => {
    const unique = Array.from(new Set(testimonials.map((t) => t.program).filter(Boolean)));
    return ['All', ...unique];
  }, [testimonials]);

  const filteredTestimonials = useMemo(() => {
    if (selectedProgram === 'All') return testimonials;
    return testimonials.filter((t) => t.program === selectedProgram);
  }, [selectedProgram, testimonials]);

  // Keep index valid if filter or array changes
  useEffect(() => {
    if (activeIndex >= filteredTestimonials.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, filteredTestimonials.length]);

  useEffect(() => {
    if (selectedProgram !== 'All' && !programs.includes(selectedProgram)) {
      setSelectedProgram('All');
    }
  }, [programs, selectedProgram]);

  const averageRating = useMemo(() => {
    if (testimonials.length === 0) return '5.0';
    const sum = testimonials.reduce(
      (acc, item) => acc + Math.min(5, Math.max(1, Number(item.rating ?? 5))),
      0
    );
    return (sum / testimonials.length).toFixed(1);
  }, [testimonials]);

  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (filteredTestimonials.length <= 1) return;
      const len = filteredTestimonials.length;
      const wrapped = ((targetIndex % len) + len) % len;
      setDirection(targetIndex >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, filteredTestimonials.length]
  );

  const handleNext = useCallback(() => {
    if (filteredTestimonials.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % filteredTestimonials.length);
  }, [filteredTestimonials.length]);

  const handlePrev = useCallback(() => {
    if (filteredTestimonials.length <= 1) return;
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length
    );
  }, [filteredTestimonials.length]);

  // Auto-advance timer (respects reduced motion, hover/focus, and manual pause)
  useEffect(() => {
    if (
      prefersReducedMotion ||
      !isPlaying ||
      isHoverPaused ||
      filteredTestimonials.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % filteredTestimonials.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPlaying, isHoverPaused, filteredTestimonials.length]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const activeItem = filteredTestimonials[activeIndex] ?? filteredTestimonials[0];
  const activeStars = activeItem
    ? Math.min(5, Math.max(1, Math.round(activeItem.rating ?? 5)))
    : 5;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-black/10 bg-[#F6F7F4] py-20 text-[#111312] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Verified Aggregate Rating Summary */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              04. Client Progress &amp; Verified Reviews
            </p>
            <h2
              id="testimonials-heading"
              className="font-editorial mt-2 text-3xl leading-[1.08] font-medium tracking-tight text-[#111312] [text-wrap:balance] sm:text-5xl"
            >
              Built With Real Everyday Discipline.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {testimonials.length > 0 && (
              <div className="flex items-center gap-4 border border-black/15 bg-white px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <StarRatingRow rating={5} size="sm" />
                  <span className="font-athletic text-2xl font-bold text-[#111312] tabular-nums">
                    {averageRating}
                  </span>
                </div>
                <span className="h-5 w-px bg-black/15" aria-hidden="true" />
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2D4A22] uppercase tabular-nums">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{testimonials.length} Verified Reviews</span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => openStudioManager('testimonials')}
              className="bracket-frame inline-flex shrink-0 items-center gap-2 border border-black/25 bg-white px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D] whitespace-nowrap"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Client Review
            </button>
          </div>
        </div>

        {testimonials.length > 0 && activeItem ? (
          <div className="mt-8">
            {/* Program Filter Controls */}
            {programs.length > 2 && (
              <div
                className="mb-6 flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter client testimonials by coaching program"
              >
                {programs.map((prog) => {
                  const active = selectedProgram === prog;
                  return (
                    <button
                      key={prog}
                      type="button"
                      onClick={() => {
                        setSelectedProgram(prog);
                        setActiveIndex(0);
                        setDirection(1);
                      }}
                      className={`border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#111312] bg-[#111312] text-[#C8F31D]'
                          : 'border-black/15 bg-white text-[#525C4F] hover:border-black hover:text-[#111312]'
                      }`}
                    >
                      {prog === 'All' ? `All Tracks (${testimonials.length})` : prog}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Dynamic Architectural Quote Carousel */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Verified Client Testimonials"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsHoverPaused(true)}
              onMouseLeave={() => setIsHoverPaused(false)}
              onFocus={() => setIsHoverPaused(true)}
              onBlur={() => setIsHoverPaused(false)}
              className="border border-black/15 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111312]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Main Featured Testimonial Quote Stage */}
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8">
                  <div>
                    {/* Top Star Rating & Verified Badge Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5">
                      <div className="flex items-center gap-3">
                        <StarRatingRow rating={activeStars} size="md" />
                        <span className="font-mono text-xs font-bold text-[#111312] tabular-nums">
                          {activeStars}.0 / 5.0
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 border border-[#2D4A22]/25 bg-[#F3F8E3] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#2D4A22] uppercase">
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{activeItem.verifiedBadge ?? 'Verified Coaching Client'}</span>
                      </div>
                    </div>

                    {/* Animated Quote Stage */}
                    <div className="relative mt-7 min-h-[190px] sm:min-h-[175px]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.blockquote
                          key={activeItem.id}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: direction * 22 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: direction * -22 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex h-full flex-col justify-between"
                        >
                          <div>
                            <Quote
                              className="h-6 w-6 text-[#2D4A22]/75"
                              aria-hidden="true"
                            />
                            <p className="font-editorial mt-4 text-xl leading-[1.42] font-normal text-[#111312] sm:text-2xl lg:text-[1.7rem]">
                              &ldquo;{activeItem.quote}&rdquo;
                            </p>
                          </div>

                          <footer className="mt-8 border-t border-black/10 pt-5">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                              <div>
                                <p className="font-editorial text-2xl font-semibold text-[#111312]">
                                  {activeItem.clientName}
                                </p>
                                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525C4F]">
                                  {activeItem.clientRole && (
                                    <>
                                      <span className="font-medium text-[#111312]">
                                        {activeItem.clientRole}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                  <span className="font-mono font-semibold text-[#2D4A22]">
                                    {activeItem.program}
                                  </span>
                                  {activeItem.timeframe && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-mono tabular-nums">
                                        {activeItem.timeframe}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>

                              {activeItem.outcome && (
                                <div className="border border-black/15 bg-[#F6F7F4] px-3.5 py-2">
                                  <span className="block font-mono text-[10px] tracking-wider text-[#525C4F] uppercase">
                                    Documented Result
                                  </span>
                                  <span className="mt-0.5 block text-xs font-semibold text-[#111312]">
                                    {activeItem.outcome}
                                  </span>
                                </div>
                              )}
                            </div>
                          </footer>
                        </motion.blockquote>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Bottom Carousel Navigation & Play/Pause Controls */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#111312] tabular-nums">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredTestimonials.length).padStart(2, '0')}
                      </span>

                      {filteredTestimonials.length > 1 && !prefersReducedMotion && (
                        <button
                          type="button"
                          onClick={() => setIsPlaying((prev) => !prev)}
                          aria-label={
                            isPlaying ? 'Pause testimonial rotation' : 'Play testimonial rotation'
                          }
                          className="inline-flex min-h-[40px] items-center gap-1.5 border border-black/15 bg-[#F6F7F4] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="h-3 w-3" aria-hidden="true" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" aria-hidden="true" />
                              <span>Auto</span>
                            </>
                          )}
                        </button>
                      )}

                      {/* Slide Progress Bars */}
                      {filteredTestimonials.length > 1 && (
                        <div className="hidden items-center gap-1.5 sm:flex">
                          {filteredTestimonials.map((item, idx) => {
                            const current = idx === activeIndex;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => goToIndex(idx)}
                                aria-label={`Show review ${idx + 1} by ${item.clientName}`}
                                aria-current={current ? 'true' : undefined}
                                className="flex h-8 items-center px-0.5"
                              >
                                <span
                                  className={`block h-1.5 transition-all duration-200 ${
                                    current
                                      ? 'w-7 bg-[#111312]'
                                      : 'w-2.5 bg-black/20 hover:bg-black/45'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {filteredTestimonials.length > 1 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous client testimonial"
                          className="inline-flex h-11 w-11 items-center justify-center border border-black/20 bg-white text-[#111312] transition-colors hover:border-black hover:bg-[#C8F31D]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next client testimonial"
                          className="inline-flex h-11 w-11 items-center justify-center border border-black/20 bg-[#111312] text-white transition-colors hover:bg-[#2A2E2B]"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Client Review Selector Queue */}
                <aside className="flex flex-col justify-between border-t border-black/15 bg-[#FAFAF8] lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#525C4F] uppercase">
                        Client Review Queue
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#2D4A22] tabular-nums">
                        {filteredTestimonials.length} Listed
                      </span>
                    </div>

                    <div className="divide-y divide-black/10">
                      {filteredTestimonials.map((item, idx) => {
                        const selected = idx === activeIndex;
                        const itemStars = Math.min(
                          5,
                          Math.max(1, Math.round(item.rating ?? 5))
                        );

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => goToIndex(idx)}
                            aria-current={selected ? 'true' : undefined}
                            className={`flex w-full flex-col gap-1.5 px-6 py-4 text-left transition-colors ${
                              selected
                                ? 'bg-[#111312] text-white'
                                : 'bg-transparent text-[#111312] hover:bg-[#ECEEE9]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate font-editorial text-base font-semibold">
                                {item.clientName}
                              </span>
                              <span
                                className={`inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold tabular-nums ${
                                  selected ? 'text-[#C8F31D]' : 'text-[#111312]'
                                }`}
                              >
                                <Star
                                  className={`h-3 w-3 ${
                                    selected
                                      ? 'fill-[#C8F31D] text-[#C8F31D]'
                                      : 'fill-[#D97706] text-[#D97706]'
                                  }`}
                                  aria-hidden="true"
                                />
                                {itemStars}.0
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2 text-[11px]">
                              <span
                                className={`font-mono font-medium ${
                                  selected ? 'text-[#C8F31D]' : 'text-[#2D4A22]'
                                }`}
                              >
                                {item.program}
                              </span>
                              <span
                                aria-hidden="true"
                                className={selected ? 'text-white/40' : 'text-black/30'}
                              >
                                ·
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 ${
                                  selected ? 'text-white/80' : 'text-[#525C4F]'
                                }`}
                              >
                                <BadgeCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span className="truncate">
                                  {item.verifiedBadge ?? 'Verified Client'}
                                </span>
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-black/10 p-6">
                    <button
                      type="button"
                      onClick={() => openStudioManager('testimonials')}
                      className="inline-flex w-full items-center justify-between border border-black/20 bg-white px-4 py-3 text-xs font-bold tracking-wider text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
                    >
                      <span>Publish New Client Review</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 border border-dashed border-black/25 bg-white p-10 text-center">
            <ShieldCheck className="mx-auto h-7 w-7 text-[#2D4A22]" aria-hidden="true" />
            <h3 className="font-editorial mt-3 text-2xl font-medium text-[#111312]">
              No Client Reviews Published Yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#525C4F]">
              Add verified client reviews with star ratings and documented training outcomes using
              the Studio Manager.
            </p>
            <button
              type="button"
              onClick={() => openStudioManager('testimonials')}
              className="mt-6 inline-flex items-center gap-2 bg-[#111312] px-6 py-3 text-xs font-bold tracking-wider text-[#C8F31D] uppercase hover:bg-[#2A2E2B]"
            >
              Publish First Verified Review
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
