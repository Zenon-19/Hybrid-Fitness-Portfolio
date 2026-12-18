import { Award, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import {
  VERIFIED_CERTIFICATES,
  type VerifiedCertificate,
} from '../data/portfolioData';

type CertCategoryFilter = 'All' | VerifiedCertificate['category'];

const FILTER_OPTIONS: { id: CertCategoryFilter; label: string }[] = [
  { id: 'All', label: 'All Certificates' },
  { id: 'Expeditions', label: 'Expeditions' },
  { id: 'Qualifications', label: 'Qualifications' },
  { id: 'Martial Arts & Honours', label: 'Martial Arts & Honours' },
];

interface CertificatesSectionProps {
  surface?: 'white' | 'stone';
}

export default function CertificatesSection({
  surface = 'white',
}: CertificatesSectionProps) {
  const [filter, setFilter] = useState<CertCategoryFilter>('All');
  const [selectedCert, setSelectedCert] = useState<VerifiedCertificate | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const visibleCertificates = useMemo(() => {
    if (filter === 'All') return VERIFIED_CERTIFICATES;
    return VERIFIED_CERTIFICATES.filter((c) => c.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      } else if (event.key === 'ArrowLeft') {
        const idx = visibleCertificates.findIndex((c) => c.id === selectedCert.id);
        if (idx !== -1) {
          setSelectedCert(
            visibleCertificates[(idx - 1 + visibleCertificates.length) % visibleCertificates.length]
          );
        }
      } else if (event.key === 'ArrowRight') {
        const idx = visibleCertificates.findIndex((c) => c.id === selectedCert.id);
        if (idx !== -1) {
          setSelectedCert(visibleCertificates[(idx + 1) % visibleCertificates.length]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert, visibleCertificates]);

  const stepSelected = (delta: number) => {
    if (!selectedCert) return;
    const idx = visibleCertificates.findIndex((c) => c.id === selectedCert.id);
    if (idx === -1) return;
    setSelectedCert(
      visibleCertificates[(idx + delta + visibleCertificates.length) % visibleCertificates.length]
    );
  };

  return (
    <section
      aria-labelledby="certificates-heading"
      className={`border-t border-black/10 py-20 text-[#0F100F] sm:py-28 ${
        surface === 'stone' ? 'editorial-grid-bone bg-[#EDEBE5]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
              05. Certificates &amp; Achievements
            </p>
            <h2
              id="certificates-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl lg:text-7xl"
            >
              Verified Proof.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#555853] sm:text-base">
              Original credentials, tournament certificates, and high-altitude expedition records.
              Select any record to inspect the full-resolution certificate.
            </p>
          </div>

          <div role="tablist" aria-label="Filter certificates" className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[44px] shrink-0 border px-4 py-2.5 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#0F100F] bg-[#0F100F] text-[#C5F36A]'
                      : 'border-black/20 bg-[#F7F6F2] text-[#0F100F] hover:border-black'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Thumbnail Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCertificates.map((cert, idx) => {
            const isBroken = Boolean(brokenImages[cert.id]);
            return (
              <motion.article
                key={cert.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.16) }}
                className="group flex flex-col justify-between border border-black/12 bg-[#F7F6F2]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Open full certificate: ${cert.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden border-b border-black/10 bg-[#EDEBE5] p-3 text-left"
                  >
                    {!isBroken ? (
                      <img
                        src={cert.imageSrc}
                        alt={cert.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenImages((prev) => ({ ...prev, [cert.id]: true }))}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-white p-4 text-center">
                        <Award className="h-7 w-7 text-[#0F100F]" aria-hidden="true" />
                        <span className="mt-2 text-xs font-semibold uppercase">{cert.title}</span>
                      </div>
                    )}
                    <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center border border-black/15 bg-white text-[#0F100F] transition-colors group-hover:bg-[#0F100F] group-hover:text-[#C5F36A]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-5">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#555853] uppercase tabular-nums">
                      {cert.index} · {cert.dateLabel}
                    </p>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-[#0F100F]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#555853]">{cert.issuer}</p>
                    <p className="mt-2 text-xs font-medium text-[#1D1F1D]">{cert.detailLine}</p>
                  </div>
                </div>

                <div className="border-t border-black/10 px-5 py-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="text-[11px] font-bold tracking-[0.16em] text-[#0F100F] uppercase hover:text-[#4F6328]"
                  >
                    Open Larger Image
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Dialog */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-black/20 bg-white text-[#0F100F] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-black/12 bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-sm">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#555853] uppercase tabular-nums">
                  {selectedCert.index} · {selectedCert.dateLabel}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSelected(-1)}
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#0F100F] hover:bg-[#0F100F] hover:text-[#C5F36A]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSelected(1)}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#0F100F] hover:bg-[#0F100F] hover:text-[#C5F36A]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-[#0F100F] text-[#C5F36A] hover:bg-[#1D1F1D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center justify-center border-b border-black/10 bg-[#EDEBE5] p-6 lg:col-span-7 lg:border-r lg:border-b-0">
                  <img
                    src={selectedCert.imageSrc}
                    alt={selectedCert.imageAlt}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#555853] uppercase">
                      {selectedCert.category}
                    </p>
                    <h3 className="font-display-athletic mt-2 text-3xl leading-none text-[#0F100F] uppercase sm:text-4xl">
                      {selectedCert.title}
                    </h3>
                    <p className="mt-4 text-sm font-semibold text-[#1D1F1D]">
                      {selectedCert.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#555853]">
                      {selectedCert.detailLine}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-black/12 pt-4 text-xs text-[#555853] tabular-nums">
                    Verified Date: {selectedCert.dateLabel}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
