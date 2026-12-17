import { Award, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { VERIFIED_CERTIFICATES, type VerifiedCertificate } from '../data/coachData';

type CertFilter = 'All' | VerifiedCertificate['category'];

const CERT_FILTER_OPTIONS: { id: CertFilter; label: string }[] = [
  { id: 'All', label: 'All Records' },
  { id: 'Coaching & Nutrition', label: 'Coaching & Nutrition' },
  { id: 'Championships', label: 'Championships' },
  { id: 'Endurance', label: 'Endurance' },
];

interface AchievementsCertificatesSectionProps {
  surface?: 'light' | 'stone';
}

export default function AchievementsCertificatesSection({
  surface = 'light',
}: AchievementsCertificatesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<CertFilter>('All');
  const [selectedCert, setSelectedCert] = useState<VerifiedCertificate | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleCertificates = useMemo(() => {
    if (filter === 'All') return VERIFIED_CERTIFICATES;
    return VERIFIED_CERTIFICATES.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleCertificates.findIndex((c) => c.id === selectedCert.id);
        if (idx !== -1) {
          setSelectedCert(
            visibleCertificates[(idx - 1 + visibleCertificates.length) % visibleCertificates.length]
          );
        }
      } else if (e.key === 'ArrowRight') {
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
    const nextIdx = (idx + delta + visibleCertificates.length) % visibleCertificates.length;
    setSelectedCert(visibleCertificates[nextIdx]);
  };

  return (
    <section
      aria-labelledby="certificates-achievements-heading"
      className={`border-t border-black/10 py-20 text-[#090A0A] sm:py-28 ${
        surface === 'stone' ? 'editorial-grid-bone bg-[#EDEBE5]' : 'editorial-grid-light bg-[#F7F6F2]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              Verified Records · Credentials &amp; Work Applied
            </p>
            <h2
              id="certificates-achievements-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              Achievements &amp; Certificates.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B4E4B] sm:text-base">
              Verified coaching qualifications, sports nutrition credentials, national championship
              podiums, and expedition records—and how each credential shapes daily hybrid training.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements and certificates"
            className="flex flex-wrap gap-2"
          >
            {CERT_FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[44px] shrink-0 border px-4 py-2.5 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-[#090A0A] bg-[#090A0A] text-[#C5F36A]'
                      : 'border-black/20 bg-white text-[#090A0A] hover:border-black hover:bg-[#EDEBE5]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Certificates & Work Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleCertificates.map((cert, idx) => {
            const isBroken = Boolean(brokenImages[cert.id]);
            return (
              <motion.article
                key={cert.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.16) }}
                className="group flex flex-col justify-between border border-black/12 bg-white"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Inspect certificate: ${cert.title}`}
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
                      <div className="flex h-full w-full flex-col items-center justify-center border border-black/12 bg-[#F7F6F2] p-4 text-center">
                        <Award className="h-7 w-7 text-[#090A0A]" aria-hidden="true" />
                        <span className="mt-2 text-xs font-bold tracking-[0.14em] text-[#090A0A] uppercase">
                          {cert.shortTitle}
                        </span>
                      </div>
                    )}
                    <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center border border-black/15 bg-white/95 text-[#090A0A] transition-colors group-hover:bg-[#090A0A] group-hover:text-[#C5F36A]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 text-[10px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase tabular-nums">
                      <span>{cert.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.category}</span>
                    </div>

                    <h3 className="font-display-athletic mt-2.5 text-2xl leading-[1.02] text-[#090A0A] uppercase">
                      {cert.shortTitle}
                    </h3>

                    <p className="mt-1.5 text-xs font-semibold text-[#171919]">{cert.issuer}</p>
                    <p className="mt-1 text-[11px] font-medium text-[#4B4E4B] tabular-nums">
                      {cert.credentialCode}
                    </p>

                    <div className="mt-4 border-t border-black/10 pt-4">
                      <p className="text-[10px] font-bold tracking-[0.16em] text-[#090A0A] uppercase">
                        Work &amp; Hybrid Application
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4B4E4B]">
                        {cert.workInPractice}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/10 px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="text-[11px] font-bold tracking-[0.16em] text-[#090A0A] uppercase transition-colors hover:text-[#4B4E4B]"
                  >
                    View Full Certificate
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Certificate Inspector Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-black/20 bg-white text-[#090A0A] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-black/12 bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-sm">
                <div className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase tabular-nums">
                  {selectedCert.index} · {selectedCert.dateLabel} · {selectedCert.credentialCode}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSelected(-1)}
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#090A0A] hover:bg-[#090A0A] hover:text-[#C5F36A]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSelected(1)}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-white text-[#090A0A] hover:bg-[#090A0A] hover:text-[#C5F36A]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate viewer"
                    className="inline-flex h-9 w-9 items-center justify-center border border-black/20 bg-[#090A0A] text-[#C5F36A] hover:bg-[#171919]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center justify-center border-b border-black/10 bg-[#EDEBE5] p-6 lg:col-span-7 lg:border-r lg:border-b-0">
                  {!brokenImages[selectedCert.id] ? (
                    <img
                      src={selectedCert.imageSrc}
                      alt={selectedCert.imageAlt}
                      referrerPolicy="no-referrer"
                      className="max-h-[68vh] w-full object-contain shadow-sm"
                    />
                  ) : (
                    <div className="flex h-64 w-full flex-col items-center justify-center bg-[#F7F6F2] p-6 text-center">
                      <Award className="h-10 w-10 text-[#090A0A]" />
                      <p className="mt-3 font-bold uppercase">{selectedCert.title}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                      {selectedCert.category}
                    </p>
                    <h3 className="font-display-athletic mt-2 text-3xl leading-none text-[#090A0A] uppercase sm:text-4xl">
                      {selectedCert.title}
                    </h3>
                    <p className="mt-4 text-sm font-semibold text-[#090A0A]">
                      {selectedCert.distinction}
                    </p>
                    <p className="mt-1 text-xs text-[#4B4E4B]">{selectedCert.issuer}</p>

                    <div className="mt-6 border-t border-black/12 pt-5">
                      <p className="text-[11px] font-bold tracking-[0.16em] text-[#090A0A] uppercase">
                        Coaching &amp; Hybrid Training Work
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#171919]">
                        {selectedCert.workInPractice}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-black/12 pt-4 text-xs text-[#4B4E4B] tabular-nums">
                    Issued: {selectedCert.dateLabel} · {selectedCert.credentialCode}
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
