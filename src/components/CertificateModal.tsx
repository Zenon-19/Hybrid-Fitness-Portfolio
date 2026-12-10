import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificateItem } from '../data/coachData';
import { COACH_PROFILE } from '../data/coachData';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  allCertificates: CertificateItem[];
  onClose: () => void;
  onSelectCertificate: (cert: CertificateItem) => void;
}

export default function CertificateModal({
  certificate,
  allCertificates,
  onClose,
  onSelectCertificate,
}: CertificateModalProps) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = allCertificates.findIndex((c) => c.id === certificate.id);
        const next = allCertificates[(idx + 1) % allCertificates.length];
        if (next) onSelectCertificate(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = allCertificates.findIndex((c) => c.id === certificate.id);
        const prev =
          allCertificates[(idx - 1 + allCertificates.length) % allCertificates.length];
        if (prev) onSelectCertificate(prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [certificate, allCertificates, onClose, onSelectCertificate]);

  if (!certificate) return null;

  const currentIndex = allCertificates.findIndex((c) => c.id === certificate.id);

  const handleStep = (delta: number) => {
    if (currentIndex === -1) return;
    const targetIdx = (currentIndex + delta + allCertificates.length) % allCertificates.length;
    onSelectCertificate(allCertificates[targetIdx]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      className="fixed inset-0 z-50 flex flex-col bg-[#070908]/95 backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0B0D0C] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-4 w-4 text-[#C8F31D]" aria-hidden="true" />
          <span className="font-mono text-xs tracking-wider text-[#8C9688] uppercase">
            {certificate.category} / {currentIndex + 1} of {allCertificates.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center border border-white/15 bg-[#121513]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Zoom out"
              className="p-2 text-[#8C9688] transition-colors hover:text-white disabled:opacity-40"
              disabled={zoom <= 1}
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="font-mono min-w-14 px-2 text-center text-xs text-[#F4F5F2] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
              aria-label="Zoom in"
              className="p-2 text-[#8C9688] transition-colors hover:text-white disabled:opacity-40"
              disabled={zoom >= 2.5}
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="border-l border-white/10 p-2 text-[#8C9688] transition-colors hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-[#121513] text-[#F4F5F2] transition-colors hover:border-[#C8F31D] hover:text-[#C8F31D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
        <div className="relative flex min-h-0 items-center justify-center overflow-auto bg-[#070908] p-4 sm:p-8 lg:col-span-8">
          <div className="relative inline-block bg-white p-2 shadow-2xl sm:p-4">
            <img
              src={certificate.imageSrc}
              alt={`${certificate.title} — ${certificate.issuingAuthority}`}
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
              }}
              className="max-h-[72vh] w-auto object-contain transition-transform duration-200 select-none"
            />
          </div>

          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous certificate"
            className="fixed top-1/2 left-3 hidden -translate-y-1/2 border border-white/15 bg-[#0B0D0C]/90 p-2.5 text-[#F4F5F2] transition-colors hover:border-[#C8F31D] hover:text-[#C8F31D] sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next certificate"
            className="fixed top-1/2 right-3 hidden -translate-y-1/2 border border-white/15 bg-[#0B0D0C]/90 p-2.5 text-[#F4F5F2] transition-colors hover:border-[#C8F31D] hover:text-[#C8F31D] lg:right-[34%] sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <aside className="flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-[#121513] p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#C8F31D] uppercase">
              {certificate.subCategory}
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight font-medium tracking-tight text-[#F4F5F2]">
              {certificate.title}
            </h2>

            <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[#8C9688] uppercase">
                  Issuing Body
                </dt>
                <dd className="mt-1 font-medium text-[#F4F5F2]">{certificate.issuingAuthority}</dd>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[#8C9688] uppercase">
                    Date / Period
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-[#F4F5F2] tabular-nums">
                    {certificate.dateIssued}
                  </dd>
                </div>
                {certificate.credentialId && (
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#8C9688] uppercase">
                      Credential ID
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-[#F4F5F2] tabular-nums">
                      {certificate.credentialId}
                    </dd>
                  </div>
                )}
              </div>
            </dl>

            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="font-mono text-[11px] tracking-wider text-[#8C9688] uppercase">
                Verified Document Details
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C2C8BE]">
                {certificate.verifiedFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C8F31D]"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
            <div className="flex gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="flex-1 border border-white/15 py-2.5 text-xs font-semibold tracking-wider text-[#F4F5F2] uppercase"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="flex-1 border border-white/15 py-2.5 text-xs font-semibold tracking-wider text-[#F4F5F2] uppercase"
              >
                Next
              </button>
            </div>

            <a
              href={COACH_PROFILE.originalPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-white/20 bg-[#181C19] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#F4F5F2] uppercase transition-colors hover:border-[#C8F31D] hover:text-[#C8F31D]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Open Full 8-Page PDF Portfolio
            </a>
            <a
              href={COACH_PROFILE.originalPdfPath}
              download="Suraj-Kanojiya-Verified-Certificates.pdf"
              className="flex w-full items-center justify-center gap-2 bg-[#C8F31D] px-4 py-3 text-xs font-bold tracking-[0.12em] text-[#0B0D0C] uppercase transition-colors hover:bg-[#b5df14]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Original PDF
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
