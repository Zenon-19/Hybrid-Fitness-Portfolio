import { Download, ExternalLink, Eye, FileCheck2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  COACH_PROFILE,
  VERIFIED_CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from '../data/coachData';

interface CertificationsGalleryProps {
  onInspectCertificate: (cert: CertificateItem) => void;
  previewOnly?: boolean;
  onViewAll?: () => void;
}

const CATEGORIES: CertificateCategory[] = [
  'All',
  'Professional Qualifications',
  'Martial Arts',
  'Competitive Achievements',
  'Trekking',
];

export default function CertificationsGallery({
  onInspectCertificate,
  previewOnly = false,
  onViewAll,
}: CertificationsGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('All');

  const items = previewOnly
    ? VERIFIED_CERTIFICATES.slice(0, 4)
    : selectedCategory === 'All'
      ? VERIFIED_CERTIFICATES
      : VERIFIED_CERTIFICATES.filter((c) => c.category === selectedCategory);

  return (
    <section
      aria-labelledby="certifications-heading"
      className="border-t border-black/10 bg-white py-20 text-[#111312] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              Verified Credentials Archive
            </p>
            <h2
              id="certifications-heading"
              className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#111312] sm:text-5xl"
            >
              Certifications &amp; Official Records
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525C4F] sm:text-base">
              Original scanned documentation covering personal training, sports nutrition,
              Kukkiwon 1st Dan certification, Olympic &amp; National medals, Delhi State participation,
              and high-altitude Everest Region completion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={COACH_PROFILE.originalPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-black/20 bg-white px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-black"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Original PDF
            </a>
            <a
              href={COACH_PROFILE.originalPdfPath}
              download="Suraj-Kanojiya-Verified-Certificates.pdf"
              className="inline-flex items-center gap-2 bg-[#C8F31D] px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download All (PDF)
            </a>
          </div>
        </div>

        {!previewOnly && (
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? VERIFIED_CERTIFICATES.length
                  : VERIFIED_CERTIFICATES.filter((c) => c.category === category).length;
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    active
                      ? 'border-[#111312] bg-[#111312] text-[#C8F31D]'
                      : 'border-black/15 bg-[#F6F7F4] text-[#525C4F] hover:border-black hover:text-[#111312]'
                  }`}
                >
                  {category}{' '}
                  <span className="font-mono ml-1 text-[11px] opacity-80 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {items.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.2) }}
              className="group flex flex-col border border-black/15 bg-[#F6F7F4] transition-colors hover:border-black"
            >
              <button
                type="button"
                onClick={() => onInspectCertificate(cert)}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#ECEEE9] p-4 text-left sm:p-6"
              >
                <img
                  src={cert.imageSrc}
                  alt={`${cert.title} certificate issued by ${cert.issuingAuthority}`}
                  loading="lazy"
                  className="max-h-full w-auto border border-black/10 bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#111312] px-3 py-1.5 font-mono text-[11px] tracking-wider text-white uppercase transition-colors group-hover:bg-[#C8F31D] group-hover:text-[#111312]">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between bg-white p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    <span className="font-semibold text-[#2D4A22]">{cert.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{cert.dateIssued}</span>
                  </div>

                  <h3 className="font-editorial mt-2.5 text-2xl leading-tight font-medium tracking-tight text-[#111312] sm:text-3xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#2A2F28]">
                    {cert.issuingAuthority}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#525C4F]">
                    <FileCheck2 className="h-3.5 w-3.5 text-[#2D4A22]" aria-hidden="true" />
                    {cert.credentialId ?? cert.subCategory}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectCertificate(cert)}
                    className="text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:text-[#2D4A22]"
                  >
                    Zoom Scan
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {previewOnly && onViewAll && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onViewAll}
              className="bracket-frame border border-black/25 bg-[#F6F7F4] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
            >
              Explore All {VERIFIED_CERTIFICATES.length} Verified Certificates
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
