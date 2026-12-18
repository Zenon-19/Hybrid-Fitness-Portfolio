import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ATHLETE_GALLERY_ITEMS,
  type GalleryPhotoItem,
} from '../data/portfolioData';

type GalleryFilter = 'All' | GalleryPhotoItem['category'];

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Personal',
  'Training',
  'Trekking',
  'Endurance',
  'Events',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface GallerySectionProps {
  variant?: 'section' | 'standalone';
}

interface LightboxState {
  id: string;
  direction: number;
}

export default function GallerySection({ variant = 'section' }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const tabLayoutId = useId();

  const countsByCategory = useMemo(() => {
    const counts: Record<GalleryFilter, number> = {
      All: ATHLETE_GALLERY_ITEMS.length,
      Personal: 0,
      Training: 0,
      Trekking: 0,
      Endurance: 0,
      Events: 0,
    };
    for (const item of ATHLETE_GALLERY_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const visibleItems = useMemo(() => {
    if (filter === 'All') return ATHLETE_GALLERY_ITEMS;
    return ATHLETE_GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    if (!lightbox) return -1;
    return visibleItems.findIndex((item) => item.id === lightbox.id);
  }, [lightbox, visibleItems]);

  const activePhoto = activeIndex >= 0 ? visibleItems[activeIndex] : null;

  const openPhoto = useCallback((id: string) => {
    setLightbox({ id, direction: 0 });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const stepPhoto = useCallback(
    (delta: number) => {
      if (!lightbox || visibleItems.length <= 1) return;
      const idx = visibleItems.findIndex((item) => item.id === lightbox.id);
      if (idx === -1) return;
      const nextIdx = (idx + delta + visibleItems.length) % visibleItems.length;
      setLightbox({ id: visibleItems[nextIdx].id, direction: delta >= 0 ? 1 : -1 });
    },
    [lightbox, visibleItems]
  );

  const jumpToPhoto = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= visibleItems.length) return;
      const dir = activeIndex === -1 || targetIdx === activeIndex ? 0 : targetIdx > activeIndex ? 1 : -1;
      setLightbox({ id: visibleItems[targetIdx].id, direction: dir });
    },
    [activeIndex, visibleItems]
  );

  useEffect(() => {
    if (!activePhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPhoto(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepPhoto(1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activePhoto, closeLightbox, stepPhoto]);

  const slideVariants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 1 }
        : {
            opacity: 0,
            x: dir === 0 ? 0 : dir > 0 ? 48 : -48,
            scale: 0.985,
          },
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir === 0 ? 0 : dir > 0 ? -48 : 48,
            scale: 0.985,
          },
  };

  return (
    <section
      aria-labelledby={variant === 'section' ? 'athlete-gallery-heading' : undefined}
      aria-label={variant === 'standalone' ? 'Athlete photograph gallery' : undefined}
      className={`${
        variant === 'section' ? 'border-t border-black/10 py-20 sm:py-28' : 'py-12 sm:py-16'
      } bg-[#F7F6F2] text-[#0F100F]`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header (Section Mode) & Category Filter Tabs */}
        {variant === 'section' ? (
          <div className="flex flex-col justify-between gap-8 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
                07. Athlete Photography
              </p>
              <h2
                id="athlete-gallery-heading"
                className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl lg:text-7xl"
              >
                In Motion &amp; Training.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#555853] sm:text-base">
                Personal training floor frames, outdoor mornings, endurance conditioning, and
                high-altitude mountain trails.
              </p>
            </div>

            <CategoryFilterTabs
              filter={filter}
              countsByCategory={countsByCategory}
              onSelect={setFilter}
              layoutId={tabLayoutId}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-5 border-b border-black/12 pb-8 lg:flex-row lg:items-center">
            <CategoryFilterTabs
              filter={filter}
              countsByCategory={countsByCategory}
              onSelect={setFilter}
              layoutId={tabLayoutId}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />
            <p
              aria-live="polite"
              className="text-xs font-semibold tracking-[0.14em] text-[#555853] uppercase tabular-nums whitespace-nowrap"
            >
              Showing {visibleItems.length} of {ATHLETE_GALLERY_ITEMS.length} Frames · {filter}
            </p>
          </div>
        )}

        {/* Animated Editorial Gallery Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item) => {
              const broken = Boolean(brokenMap[item.id]);
              return (
                <motion.figure
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { duration: 0.26, ease: EASE_OUT_EXPO }
                  }
                  className="group border border-black/12 bg-white p-3"
                >
                  <button
                    type="button"
                    onClick={() => openPhoto(item.id)}
                    aria-label={`Open full photo: ${item.title}`}
                    className={`relative block w-full overflow-hidden bg-[#EDEBE5] ${item.aspectClass}`}
                  >
                    {!broken ? (
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenMap((prev) => ({ ...prev, [item.id]: true }))}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          item.objectPosition ?? 'object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-[#555853]">
                        <ImageOff className="h-6 w-6" aria-hidden="true" />
                        <span className="mt-2 text-xs font-semibold uppercase">{item.title}</span>
                      </div>
                    )}
                    <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-black/15 bg-white/95 text-[#0F100F] transition-colors duration-200 group-hover:bg-[#0F100F] group-hover:text-[#C5F36A]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-3 pb-1">
                    <div>
                      <p className="text-sm font-bold text-[#0F100F]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#555853]">{item.caption}</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold tracking-[0.14em] text-[#555853] uppercase">
                      {item.category}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Framer Motion Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F100F]/85 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : { duration: 0.24, ease: EASE_OUT_EXPO }
              }
              className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden border border-black/25 bg-white text-[#0F100F] shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-black/10 bg-[#F7F6F2] px-4 py-3 sm:px-6 sm:py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 text-xs font-bold tracking-[0.16em] text-[#4F6328] uppercase tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(visibleItems.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="text-black/25">
                    ·
                  </span>
                  <p className="truncate text-xs font-semibold tracking-[0.14em] text-[#555853] uppercase">
                    {activePhoto.category} · {activePhoto.title}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    disabled={visibleItems.length <= 1}
                    aria-label="Previous photo"
                    className="inline-flex h-10 w-10 items-center justify-center border border-black/20 bg-white text-[#0F100F] transition-colors hover:bg-[#0F100F] hover:text-[#C5F36A] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    disabled={visibleItems.length <= 1}
                    aria-label="Next photo"
                    className="inline-flex h-10 w-10 items-center justify-center border border-black/20 bg-white text-[#0F100F] transition-colors hover:bg-[#0F100F] hover:text-[#C5F36A] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close photo lightbox"
                    className="inline-flex h-10 w-10 items-center justify-center border border-black/20 bg-[#0F100F] text-[#C5F36A] transition-colors hover:bg-[#1D1F1D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Main Image Viewport with Directional Slide + Swipe */}
              <div className="relative flex min-h-[320px] flex-1 items-center justify-center overflow-hidden bg-[#0F100F] p-4 sm:min-h-[420px] sm:p-6">
                <AnimatePresence mode="wait" custom={lightbox?.direction ?? 0} initial={false}>
                  <motion.div
                    key={activePhoto.id}
                    custom={lightbox?.direction ?? 0}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : { duration: 0.24, ease: EASE_OUT_EXPO }
                    }
                    drag={visibleItems.length > 1 && !prefersReducedMotion ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55 || info.velocity.x < -300) {
                        stepPhoto(1);
                      } else if (info.offset.x > 55 || info.velocity.x > 300) {
                        stepPhoto(-1);
                      }
                    }}
                    className={`flex w-full items-center justify-center ${
                      visibleItems.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                    }`}
                  >
                    {!brokenMap[activePhoto.id] ? (
                      <img
                        src={activePhoto.imageSrc}
                        alt={activePhoto.imageAlt}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="max-h-[60vh] w-auto max-w-full object-contain select-none"
                      />
                    ) : (
                      <div className="flex h-64 w-full max-w-md flex-col items-center justify-center border border-white/15 bg-[#1D1F1D] p-6 text-[#A4A49C]">
                        <ImageOff className="h-7 w-7" aria-hidden="true" />
                        <span className="mt-2 text-xs font-semibold uppercase">
                          {activePhoto.title}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Caption + Thumbnail Filmstrip */}
              <div className="border-t border-black/10 bg-white px-4 py-3 sm:px-6 sm:py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-bold text-[#0F100F]">{activePhoto.title}</span>
                  <span className="text-[#555853]">{activePhoto.caption}</span>
                </div>

                {visibleItems.length > 1 && (
                  <div
                    role="listbox"
                    aria-label="Gallery thumbnails"
                    className="mt-3 flex items-center gap-2 overflow-x-auto border-t border-black/10 pt-3"
                  >
                    {visibleItems.map((thumb, idx) => {
                      const isCurrent = thumb.id === activePhoto.id;
                      return (
                        <button
                          key={thumb.id}
                          type="button"
                          role="option"
                          aria-selected={isCurrent}
                          aria-label={`View ${thumb.title}`}
                          onClick={() => jumpToPhoto(idx)}
                          className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-opacity ${
                            isCurrent
                              ? 'border-[#0F100F] opacity-100 ring-1 ring-[#0F100F]'
                              : 'border-black/15 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={thumb.imageSrc}
                            alt=""
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover ${
                              thumb.objectPosition ?? 'object-center'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface CategoryFilterTabsProps {
  filter: GalleryFilter;
  countsByCategory: Record<GalleryFilter, number>;
  onSelect: (category: GalleryFilter) => void;
  layoutId: string;
  prefersReducedMotion: boolean;
}

function CategoryFilterTabs({
  filter,
  countsByCategory,
  onSelect,
  layoutId,
  prefersReducedMotion,
}: CategoryFilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter gallery photos"
      className="flex flex-wrap items-center gap-1.5 bg-[#EDEBE5] p-1.5"
    >
      {GALLERY_FILTERS.map((cat) => {
        const active = filter === cat;
        const count = countsByCategory[cat];
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(cat)}
            className={`relative min-h-[44px] shrink-0 px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-200 ${
              active ? 'text-[#C5F36A]' : 'text-[#0F100F] hover:text-[#4F6328]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 420, damping: 34 }
                }
                className="absolute inset-0 bg-[#0F100F]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span>{cat}</span>
              <span
                className={`text-[10px] tabular-nums ${
                  active ? 'text-[#C5F36A]/85' : 'text-[#555853]'
                }`}
              >
                {count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

