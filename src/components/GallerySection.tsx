import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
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

export default function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhotoItem | null>(null);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const visibleItems = useMemo(() => {
    if (filter === 'All') return ATHLETE_GALLERY_ITEMS;
    return ATHLETE_GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === activePhoto.id);
        if (idx !== -1) {
          setActivePhoto(visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]);
        }
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === activePhoto.id);
        if (idx !== -1) {
          setActivePhoto(visibleItems[(idx + 1) % visibleItems.length]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto, visibleItems]);

  const stepPhoto = (delta: number) => {
    if (!activePhoto) return;
    const idx = visibleItems.findIndex((i) => i.id === activePhoto.id);
    if (idx === -1) return;
    setActivePhoto(visibleItems[(idx + delta + visibleItems.length) % visibleItems.length]);
  };

  return (
    <section
      aria-labelledby="athlete-gallery-heading"
      className="border-t border-black/10 bg-[#F7F6F2] py-20 text-[#0F100F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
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

          <div role="tablist" aria-label="Filter gallery photos" className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`min-h-[44px] shrink-0 border px-4 py-2.5 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#0F100F] bg-[#0F100F] text-[#C5F36A]'
                      : 'border-black/20 bg-white text-[#0F100F] hover:border-black'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Varied Ratio Editorial Masonry Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => {
            const broken = Boolean(brokenMap[item.id]);
            return (
              <motion.figure
                key={item.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.16) }}
                className="group break-inside-avoid border border-black/12 bg-white p-3"
              >
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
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
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                        item.objectPosition ?? 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-[#555853]">
                      <ImageOff className="h-6 w-6" aria-hidden="true" />
                      <span className="mt-2 text-xs font-semibold uppercase">{item.title}</span>
                    </div>
                  )}
                  <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center border border-black/15 bg-white/95 text-[#0F100F] transition-colors group-hover:bg-[#0F100F] group-hover:text-[#C5F36A]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-3 pb-1">
                  <div>
                    <p className="text-sm font-bold text-[#0F100F]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#555853]">{item.caption}</p>
                  </div>
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#555853] uppercase">
                    {item.category}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden border border-black/20 bg-white text-[#0F100F] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-black/10 bg-[#F7F6F2] px-6 py-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#555853] uppercase">
                  {activePhoto.category} · {activePhoto.title}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#0F100F] hover:bg-[#0F100F] hover:text-[#C5F36A]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#0F100F] hover:bg-[#0F100F] hover:text-[#C5F36A]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePhoto(null)}
                    aria-label="Close photo lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-[#0F100F] text-[#C5F36A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center bg-[#0F100F] p-4 sm:p-6">
                <img
                  src={activePhoto.imageSrc}
                  alt={activePhoto.imageAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-6 py-4 text-xs">
                <span className="font-bold text-[#0F100F]">{activePhoto.title}</span>
                <span className="text-[#555853]">{activePhoto.caption}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
