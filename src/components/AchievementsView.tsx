import { Award, Eye, Medal, Mountain, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ATHLETIC_MILESTONES,
  KEY_METRICS,
  VERIFIED_CERTIFICATES,
  type CertificateItem,
  type PageId,
} from '../data/coachData';
import AnimatedCounter from './AnimatedCounter';
import LaurelWreath from './LaurelWreath';
import VisualArchiveSection from './VisualArchiveSection';

interface AchievementsViewProps {
  onInspectCertificate: (cert: CertificateItem) => void;
  onNavigate: (page: PageId) => void;
}

export default function AchievementsView({
  onInspectCertificate,
  onNavigate,
}: AchievementsViewProps) {
  const findCert = (id?: string) => VERIFIED_CERTIFICATES.find((c) => c.id === id);

  return (
    <div className="bg-white text-[#111312]">
      <section className="hairline-crosshair-light border-b border-black/10 bg-[#F6F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-6">
            <LaurelWreath year="2015" title="Delhi Olympic Gold" subtitle="Taekwondo U-74kg" />
            <LaurelWreath year="2017" title="National Bronze" subtitle="10th Open National" />
            <LaurelWreath year="2019" title="Kukkiwon 1st Dan" subtitle="Black Belt HQ" />
            <LaurelWreath year="5,364m" title="Everest Base Camp" subtitle="Kala Patthar 5,644m" />
          </div>

          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
            02. Athletic Record &amp; Milestones
          </p>
          <h1 className="font-editorial mt-3 max-w-4xl text-5xl leading-[1.0] font-semibold tracking-tight text-[#111312] sm:text-6xl lg:text-7xl">
            Proven in Competition <span className="text-[#525C4F]">&amp; High Altitude.</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#525C4F] sm:text-lg">
            Every achievement documented here is backed by an official certificate or competition
            merit record—from South District State appearances in 2013 to Delhi Olympic Gold,
            National Bronze, Kukkiwon 1st Dan, and Everest Region expeditions.
          </p>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {KEY_METRICS.map((m) => (
            <div key={m.id} className="border-t border-black/15 pt-4">
              <div className="font-athletic text-4xl font-bold text-[#111312] sm:text-5xl">
                <AnimatedCounter target={m.value} suffix={m.suffix} />
              </div>
              <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-[#2D4A22] uppercase">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#111312] sm:text-4xl">
            Headline Honours &amp; Expeditions
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Medal,
                meta: 'Oct 2015 · Delhi Olympic Games',
                title: 'Delhi Olympic Gold Medalist',
                copy: 'Taekwondo Sr. Boys Under 74 Kg · Awarded by Delhi Olympic Association.',
                certId: 'cert-delhi-olympic-2015',
                cta: 'Inspect Merit Certificate',
              },
              {
                icon: Award,
                meta: 'Sep 2017 · 10th Open National',
                title: 'National Bronze Medalist',
                copy: 'Senior Men Under 63 Kg representing Delhi State at Sher-E-Kashmir Indoor Stadium.',
                certId: 'cert-national-2017',
                cta: 'Inspect Merit Certificate',
              },
              {
                icon: ShieldCheck,
                meta: 'Sep 2019 · Kukkiwon HQ',
                title: '1st Dan Black Belt',
                copy: 'Official DAN Certificate No. 05667923 from World Taekwondo Headquarters.',
                certId: 'cert-kukkiwon-2019',
                cta: 'Inspect DAN Certificate',
              },
              {
                icon: Mountain,
                meta: 'May 2026 · Nepal Himalayas',
                title: '5,364m EBC & 5,644m Kala Patthar',
                copy: 'Verified Everest Region trek completion certified by SPCC & Khumbu Rural Municipality.',
                certId: 'cert-everest-2026',
                cta: 'Inspect Trek Certificate',
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col justify-between border border-black/15 bg-[#F6F7F4] p-6 transition-colors hover:border-black"
                >
                  <div>
                    <Icon className="h-5 w-5 text-[#111312]" aria-hidden="true" />
                    <p className="mt-4 font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                      {card.meta}
                    </p>
                    <h3 className="font-editorial mt-2 text-2xl font-medium text-[#111312]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#525C4F]">{card.copy}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const cert = findCert(card.certId);
                      if (cert) onInspectCertificate(cert);
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#111312] uppercase hover:text-[#2D4A22]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {card.cta}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hairline-crosshair-light border-t border-black/10 bg-[#F6F7F4] py-16 text-[#111312] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                Chronological Log · 2013–2026
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111312] sm:text-5xl">
                Athletic Milestone Timeline
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('certifications')}
              className="bracket-frame self-start border border-black/20 bg-white px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
            >
              Open Certificate Archive
            </button>
          </div>

          <div className="mt-10 divide-y divide-black/10 border-b border-black/10">
            {ATHLETIC_MILESTONES.map((item, idx) => {
              const linkedCert = findCert(item.certificateId);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                  className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-3">
                    <div className="font-athletic text-4xl font-bold text-[#111312] tabular-nums">
                      {item.year}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#525C4F] uppercase">
                      {item.dateLabel}
                    </div>
                  </div>

                  <div className="md:col-span-6">
                    <div className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                      <span className="font-semibold text-[#111312]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.distinction}</span>
                    </div>
                    <h3 className="font-editorial mt-1.5 text-2xl font-medium text-[#111312] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#2A2F28]">{item.description}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#525C4F]">
                      {item.organization} · {item.location}
                    </p>
                  </div>

                  <div className="flex md:col-span-3 md:justify-end">
                    {linkedCert && (
                      <button
                        type="button"
                        onClick={() => onInspectCertificate(linkedCert)}
                        className="inline-flex items-center gap-2 border border-black/20 bg-white px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-[#111312] hover:bg-[#C8F31D]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        View Document
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <VisualArchiveSection />
    </div>
  );
}
