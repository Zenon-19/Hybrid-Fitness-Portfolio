import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Compass,
  Dumbbell,
  Eye,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import {
  COACHING_SERVICES,
  COACH_PROFILE,
  KEY_METRICS,
  VERIFIED_CERTIFICATES,
  type CertificateItem,
  type PageId,
} from '../data/coachData';
import AnimatedCounter from './AnimatedCounter';
import CertificationsGallery from './CertificationsGallery';
import HeroCanvas from './HeroCanvas';
import LaurelWreath from './LaurelWreath';
import TestimonialsSection from './TestimonialsSection';
import TrainingBlueprintLab from './TrainingBlueprintLab';
import VisualArchiveSection from './VisualArchiveSection';

interface HomeViewProps {
  onNavigate: (page: PageId, prefillService?: string, prefillNote?: string) => void;
  onInspectCertificate: (cert: CertificateItem) => void;
}

type SpotlightMode = 'combat' | 'strength' | 'altitude';

const SPOTLIGHT_REELS: {
  id: SpotlightMode;
  code: string;
  label: string;
  metric: string;
  detail: string;
}[] = [
  {
    id: 'combat',
    code: '01',
    label: 'Kukkiwon Combat',
    metric: '1st Dan · Olympic Gold',
    detail: 'Precision kicking mechanics, punching speed, and practical self-defence.',
  },
  {
    id: 'strength',
    code: '02',
    label: 'Hybrid Strength',
    metric: '1,000+ Clients Coached',
    detail: 'Safe, progressive strength training and sustainable sports nutrition.',
  },
  {
    id: 'altitude',
    code: '03',
    label: 'Everest Endurance',
    metric: '5,364m EBC · 5,644m KP',
    detail: 'High-altitude trekking preparation and resilient aerobic stamina.',
  },
];

const METHODOLOGY_LEDGER = [
  {
    key: 'Assessment',
    value: 'Posture, joint mobility, fitness baseline, and schedule audit before programming begins.',
  },
  {
    key: 'Format',
    value: '1-on-1 Personal Coaching, Small Group Sessions (New Delhi), Online Coaching, and Workshops.',
  },
  {
    key: 'Progression',
    value: 'Structured incremental loads and conditioning cycles matched safely to ages 10+.',
  },
  {
    key: 'Nutrition',
    value: 'Certified sports nutrition guidance focused on realistic habits—no crash diets.',
  },
  {
    key: 'Discipline',
    value: 'Hybrid blend of strength training, functional conditioning, and martial arts composure.',
  },
];

const MARQUEE_ITEMS = [
  'Suraj Kanojiya · Hybrid Fitness Coach',
  'Kukkiwon 1st Dan Black Belt',
  'Delhi Olympic Gold Medalist',
  'National Bronze Medalist',
  '5,364m Everest Base Camp Trek',
  'Sports Nutrition Qualified',
  'Safdarjung Enclave, New Delhi & Online',
];

export default function HomeView({ onNavigate, onInspectCertificate }: HomeViewProps) {
  const [heroMode, setHeroMode] = useState<SpotlightMode>('combat');
  const { studio, openStudioManager } = useStudio();

  const activeReel = SPOTLIGHT_REELS.find((r) => r.id === heroMode) ?? SPOTLIGHT_REELS[0];
  const findCert = (id: string) => VERIFIED_CERTIFICATES.find((c) => c.id === id);
  const portraitPhoto = studio.mediaItems.find((item) => item.slot === 'portrait');

  return (
    <div className="bg-white text-[#111312]">
      {/* 1. ARCHITECTURAL LIGHT HERO WITH INTERACTIVE CANVAS & CROSSHAIR GRID */}
      <section className="hairline-crosshair-light relative flex min-h-[84vh] flex-col justify-between overflow-hidden border-b border-black/10 bg-white">
        <HeroCanvas mode={heroMode} />

        {/* Subtle vertical dashed structural dividers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto hidden max-w-7xl px-8 lg:grid lg:grid-cols-12"
        >
          <div className="col-span-3 border-r border-dashed border-black/10" />
          <div className="col-span-5 border-r border-dashed border-black/10" />
          <div className="col-span-4" />
        </div>

        {/* Top Location & Experience Metadata Strip */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-b border-black/10 px-4 py-4 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono tracking-[0.14em] text-[#525C4F] uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#111312]" aria-hidden="true" />
            <span>{COACH_PROFILE.locationFull}</span>
          </div>
          <span className="font-mono font-medium tracking-[0.14em] text-[#525C4F] uppercase">
            15+ Years Athletics · 10+ Years Coaching · Ages 10+
          </span>
        </div>

        {/* Main Centerpiece Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <LaurelWreath year="2015" title="Delhi Olympic Gold" subtitle="Taekwondo U-74kg" />
            <LaurelWreath year="2017" title="National Bronze" subtitle="10th Open National" />
            <LaurelWreath year="2019" title="Kukkiwon 1st Dan" subtitle="Black Belt HQ" />
            <LaurelWreath year="5,364m" title="Everest Base Camp" subtitle="Kala Patthar 5,644m" />
          </motion.div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-8"
            >
              <h1 className="font-editorial text-5xl leading-[0.96] font-semibold tracking-tight text-[#111312] [text-wrap:balance] sm:text-7xl lg:text-[5.25rem]">
                Hybrid Training Is <br className="hidden sm:inline" />
                <span className="text-[#525C4F]">More Than</span> Technique.
              </h1>
            </motion.div>

            {/* Right Active Spotlight Readout + Live Portrait Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-4"
            >
              <div className="bracket-frame border border-black/15 bg-white/95 p-5 text-[#111312] backdrop-blur-sm">
                {portraitPhoto && (
                  <div className="mb-4 flex items-center gap-3 border-b border-black/10 pb-3.5">
                    <img
                      src={portraitPhoto.url}
                      alt={portraitPhoto.caption || 'Suraj Kanojiya'}
                      className="h-14 w-14 shrink-0 border border-black/15 object-cover"
                    />
                    <div>
                      <p className="font-editorial text-base font-semibold text-[#111312]">
                        {COACH_PROFILE.fullName}
                      </p>
                      <p className="font-mono text-[10px] tracking-wider text-[#2D4A22] uppercase">
                        {COACH_PROFILE.brandTitle}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#525C4F] uppercase">
                  <span>Active Discipline · {activeReel.code}</span>
                  <span className="bg-[#C8F31D] px-2 py-0.5 font-semibold text-[#111312]">
                    {activeReel.metric}
                  </span>
                </div>
                <p className="font-editorial mt-2.5 text-xl font-semibold text-[#111312]">
                  {activeReel.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525C4F]">
                  {activeReel.detail}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Lower Crosshair Action Bar */}
        <div className="relative z-10 border-t border-black/10 bg-[#F6F7F4]/95 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-wrap gap-2.5 lg:col-span-4">
              {SPOTLIGHT_REELS.map((reel) => {
                const active = heroMode === reel.id;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setHeroMode(reel.id)}
                    className={`bracket-frame flex flex-col items-start border px-3.5 py-2 text-left transition-colors ${
                      active
                        ? 'border-[#111312] bg-[#111312] text-white'
                        : 'border-black/15 bg-white text-[#525C4F] hover:border-black/45 hover:text-[#111312]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[9px] tracking-wider uppercase ${
                        active ? 'text-[#C8F31D]' : 'text-[#525C4F]'
                      }`}
                    >
                      {reel.code} · Focus
                    </span>
                    <span className="mt-0.5 text-xs font-semibold">{reel.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs leading-relaxed text-[#3D423B] sm:text-sm lg:col-span-4">
              Built for everyday people and athletes alike—combining safe strength progression,
              martial arts agility, and sustainable sports nutrition without guesswork.
            </p>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('coaching')}
                className="inline-flex items-center gap-2 bg-[#111312] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#2A2E2B] whitespace-nowrap"
              >
                Explore Coaching
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 bg-[#C8F31D] px-5 py-3.5 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312] whitespace-nowrap"
              >
                Book a Session
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC CREDENTIALS MARQUEE BAND */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-black/15 bg-[#111312] py-3 text-white"
      >
        <div className="animate-marquee flex items-center gap-8 font-mono text-[11px] font-medium tracking-[0.18em] uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8">
              <span>{item}</span>
              <span className="text-[#C8F31D]">+</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. EDITORIAL STORY SPREAD + METRICS & HONOURS PANEL */}
      <section className="border-b border-black/10 bg-[#F6F7F4] py-20 text-[#111312] sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="border-dashed border-black/15 lg:col-span-4 lg:border-r lg:pr-8">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              01. Coaching Philosophy
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-8 lg:pl-6"
          >
            <h2 className="font-editorial text-4xl leading-[1.05] font-medium tracking-tight text-[#111312] [text-wrap:balance] sm:text-5xl lg:text-6xl">
              Built From 15 Years of Grit.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#2A2F28] sm:text-lg">
              {COACH_PROFILE.aboutIntroLead}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#525C4F] sm:text-base">
              {COACH_PROFILE.aboutIntroBody} {COACH_PROFILE.coachingNarrative}
            </p>
          </motion.div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden border border-black/15 bg-white lg:grid-cols-12">
            <div className="relative flex flex-col justify-between border-b border-black/10 p-7 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#525C4F] uppercase">
                <span>Verified Experience Numbers</span>
                <span className="font-semibold text-[#2D4A22]">Verified Archive</span>
              </div>

              <div className="my-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {KEY_METRICS.map((m) => (
                  <div key={m.id} className="border-t border-black/15 pt-4">
                    <div className="font-athletic text-4xl font-bold text-[#111312] sm:text-5xl">
                      <AnimatedCounter target={m.value} suffix={m.suffix} />
                    </div>
                    <p className="mt-1 font-mono text-[11px] font-semibold tracking-wider text-[#2D4A22] uppercase">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/10 pt-5 font-mono text-[11px] text-[#525C4F]">
                <span>Thoughtful progression</span>
                <span aria-hidden="true">·</span>
                <span>Athlete-first approach</span>
                <span aria-hidden="true">·</span>
                <span>Built on real experience</span>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[#FAFAF8] p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                  Highlighted Honour · 2015 &amp; 2017
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-medium text-[#111312]">
                  Olympic &amp; National Medalist
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#525C4F]">
                  Delhi Olympic Games Gold (2015 · U-74kg) and 10th Open National Championship
                  Bronze (2017 · U-63kg).
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  findCert('cert-delhi-olympic-2015'),
                  findCert('cert-national-2017'),
                ].map(
                  (cert) =>
                    cert && (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => onInspectCertificate(cert)}
                        className="group relative aspect-[4/3] overflow-hidden border border-black/15 bg-white p-2 text-left transition-colors hover:border-black"
                      >
                        <img
                          src={cert.imageSrc}
                          alt={cert.title}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-1.5 bottom-1.5 bg-[#111312] px-2 py-0.5 font-mono text-[9px] text-[#C8F31D] uppercase">
                          Inspect
                        </span>
                      </button>
                    )
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('achievements')}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase hover:text-[#2D4A22]"
              >
                Explore Full Milestone Log
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE-COLUMN TRAINING PILLARS */}
      <section className="border-b border-black/10 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end">
            <h2 className="font-editorial max-w-xl text-3xl leading-[1.1] font-medium tracking-tight text-[#111312] [text-wrap:balance] sm:text-5xl">
              No two athletes need the same kind of coaching.
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-[#525C4F] sm:text-sm">
              Age 10 to competitive adults—every plan starts from your movement patterns, training
              environment, and recovery rhythm.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                index: '01',
                title: 'Movement & Martial Arts',
                caption:
                  'Sharpen kicking mechanics, punching control, footwork balance, and practical self-defence fundamentals.',
                icon: ShieldCheck,
                visual: (
                  <svg
                    viewBox="0 0 280 180"
                    aria-hidden="true"
                    className="h-full w-full"
                    fill="none"
                  >
                    <circle cx="140" cy="90" r="62" stroke="rgba(17,19,18,0.12)" />
                    <circle cx="140" cy="90" r="36" stroke="rgba(45,74,34,0.35)" />
                    <path d="M40 135 Q140 25 245 72" stroke="#111312" strokeWidth="1.8" />
                    <path
                      d="M45 148 Q145 58 242 108"
                      stroke="rgba(45,74,34,0.4)"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                  </svg>
                ),
              },
              {
                index: '02',
                title: 'Strength & Recomposition',
                caption:
                  'Build lean muscle, burn body fat sustainably, and protect joints through intelligent progressive overload.',
                icon: Dumbbell,
                visual: (
                  <svg
                    viewBox="0 0 280 180"
                    aria-hidden="true"
                    className="h-full w-full"
                    fill="none"
                  >
                    <line x1="24" y1="140" x2="256" y2="140" stroke="rgba(17,19,18,0.18)" />
                    {[48, 86, 124, 162, 200, 238].map((x, idx) => (
                      <rect
                        key={x}
                        x={x - 10}
                        y={140 - (idx + 1) * 18}
                        width="20"
                        height={(idx + 1) * 18}
                        fill={idx === 5 ? '#C8F31D' : 'rgba(17,19,18,0.14)'}
                        stroke={idx === 5 ? '#111312' : 'none'}
                        strokeWidth={idx === 5 ? '1.2' : '0'}
                      />
                    ))}
                  </svg>
                ),
              },
              {
                index: '03',
                title: 'Endurance & High Altitude',
                caption:
                  'Condition legs, lungs, and steady pacing for long-distance fitness or Himalayan treks up to 5,364m+.',
                icon: Compass,
                visual: (
                  <svg
                    viewBox="0 0 280 180"
                    aria-hidden="true"
                    className="h-full w-full"
                    fill="none"
                  >
                    <path
                      d="M20 148 L72 114 L106 124 L152 72 L188 94 L224 40 L262 148 Z"
                      fill="rgba(200,243,29,0.22)"
                      stroke="rgba(17,19,18,0.25)"
                    />
                    <path
                      d="M20 148 L72 114 L106 124 L152 72 L188 94 L224 40"
                      stroke="#111312"
                      strokeWidth="2"
                    />
                    <circle
                      cx="224"
                      cy="40"
                      r="4.5"
                      fill="#C8F31D"
                      stroke="#111312"
                      strokeWidth="1.5"
                    />
                  </svg>
                ),
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col justify-between border border-black/15 bg-[#F6F7F4] transition-colors hover:border-black"
                >
                  <div className="border-b border-black/10 px-6 py-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono bg-[#C8F31D] px-2 py-0.5 text-[11px] font-bold text-[#111312]">
                        {pillar.index}
                      </span>
                      <Icon className="h-4 w-4 text-[#525C4F]" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial mt-2 text-xl font-semibold text-[#111312]">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="h-44 bg-white p-4">{pillar.visual}</div>

                  <p className="border-t border-black/10 p-6 text-xs leading-relaxed text-[#525C4F] sm:text-sm">
                    {pillar.caption}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FOUNDER & HEAD COACH LAYERED EDITORIAL SPREAD + DEDICATED PORTRAIT SLOT */}
      <section className="border-b border-black/10 bg-[#F6F7F4] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative border border-black/15 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#525C4F] uppercase">
                <span>Founder &amp; Head Coach</span>
                <span className="font-semibold text-[#111312]">New Delhi · 110029</span>
              </div>

              {portraitPhoto ? (
                <div className="relative mt-5 overflow-hidden border border-black/15 bg-[#F6F7F4]">
                  <img
                    src={portraitPhoto.url}
                    alt={portraitPhoto.caption || 'Suraj Kanojiya — Hybrid Fitness Coach'}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative mt-6 h-72 w-full sm:h-80">
                  <div className="absolute inset-0 border border-black/10 bg-[#F6F7F4] p-3">
                    <img
                      src="/assets/certificates/cert-8.jpg"
                      alt="Kukkiwon 1st Dan Taekwondo Certificate"
                      loading="lazy"
                      className="h-full w-full object-contain opacity-35 grayscale"
                    />
                  </div>
                  <div className="absolute top-6 right-5 bottom-6 left-5 flex flex-col items-center justify-center border border-black/20 bg-white/95 p-5 text-center shadow-lg">
                    <Camera className="h-6 w-6 text-[#525C4F]" aria-hidden="true" />
                    <p className="font-editorial mt-2.5 text-xl font-medium text-[#111312]">
                      Coach Portrait Slot
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#525C4F]">
                      Dedicated frame for Suraj Kanojiya’s official profile photograph.
                    </p>
                    <button
                      type="button"
                      onClick={() => openStudioManager('media', 'portrait')}
                      className="mt-4 border border-black/25 bg-[#F6F7F4] px-3.5 py-2 text-[11px] font-bold tracking-wider text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
                    >
                      Upload Portrait Photo
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-end justify-between border-t border-black/10 pt-5">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#111312]">
                    {COACH_PROFILE.fullName}
                  </h3>
                  <p className="font-mono text-[11px] text-[#525C4F] uppercase">
                    {COACH_PROFILE.brandTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('certifications')}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2D4A22] uppercase hover:underline"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  All 8 Records
                </button>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <h2 className="font-editorial text-3xl leading-[1.15] font-normal tracking-tight text-[#111312] sm:text-4xl lg:text-[2.65rem]">
              With over a decade coaching across everyday beginners and competitive athletes, his
              approach unites{' '}
              <span className="text-[#525C4F]">
                technical martial arts knowledge, safe strength programming, and practical sports
                nutrition
              </span>{' '}
              into results that hold up in real life.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-black/15 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs font-bold text-[#111312] uppercase">
                  10+ Years Coaching
                </p>
                <p className="mt-1 text-xs text-[#525C4F]">
                  Previously associated with {COACH_PROFILE.previousAcademy}.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-[#111312] uppercase">
                  Competitive Pedigree
                </p>
                <p className="mt-1 text-xs text-[#525C4F]">
                  Delhi Olympic Gold (2015), National Bronze (2017) &amp; Kukkiwon Black Belt.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-[#111312] uppercase">
                  Verified Credentials
                </p>
                <p className="mt-1 text-xs text-[#525C4F]">
                  Personal Coaching &amp; Sports Nutrition Certified · Ages 10+.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="bracket-frame inline-flex items-center gap-2 border border-black/25 bg-white px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
              >
                Read Coach Story
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. INTERACTIVE BLUEPRINT LAB WITH 5-AXIS RADAR + LEDGER */}
      <section className="hairline-crosshair-light bg-white py-20 text-[#111312] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-black/15 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                02. Interactive Training Lab
              </span>
              <h2 className="font-editorial mt-2 text-4xl leading-[1.05] font-medium tracking-tight text-[#111312] [text-wrap:balance] sm:text-5xl">
                The Work Continues <br className="hidden sm:inline" />
                Beyond One Session.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#525C4F] lg:col-span-5">
              Consistency comes from knowing exactly why each exercise is in your plan. Use the
              interactive hybrid simulator below or explore our 7 structured coaching tracks.
            </p>
          </div>

          <div className="mt-12">
            <TrainingBlueprintLab onApplyBlueprint={onNavigate} />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {COACHING_SERVICES.slice(0, 4).map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex flex-col justify-between border border-black/15 bg-[#F6F7F4] p-6 transition-colors hover:border-black"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[#525C4F]">
                    {service.index}
                  </span>
                  <h3 className="font-editorial mt-2 text-xl font-semibold text-[#111312]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525C4F]">
                    {service.shortDescription}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', service.title)}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#111312] uppercase hover:text-[#2D4A22]"
                >
                  Enquire
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('coaching')}
              className="bracket-frame inline-flex items-center gap-2 border border-black/20 bg-white px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase hover:border-black hover:bg-[#C8F31D]"
            >
              View All 7 Coaching Services
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-16 divide-y divide-black/10 border-t border-b border-black/15">
            {METHODOLOGY_LEDGER.map((row) => (
              <div
                key={row.key}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center"
              >
                <span className="font-mono text-xs font-semibold text-[#525C4F] uppercase sm:col-span-3">
                  {row.key}
                </span>
                <span className="text-sm text-[#111312] sm:col-span-9">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VISUAL FIELD & MEDIA SLOTS (MARTIAL ARTS, GYM COACHING, EVEREST) */}
      <VisualArchiveSection />

      {/* 7. VERIFIED CERTIFICATIONS PREVIEW */}
      <CertificationsGallery
        previewOnly
        onInspectCertificate={onInspectCertificate}
        onViewAll={() => onNavigate('certifications')}
      />

      {/* 8. CLIENT STORIES & TESTIMONIALS SECTION */}
      <TestimonialsSection />

      {/* 9. CLOSING CONVERSION SPREAD */}
      <section className="hairline-crosshair-light border-t border-black/10 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="font-mono bg-[#C8F31D] px-2.5 py-1 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase">
              Safdarjung Enclave, New Delhi &amp; Online
            </span>
            <h2 className="font-editorial mt-4 text-4xl leading-[1.05] font-medium tracking-tight text-[#111312] sm:text-6xl">
              Let’s Talk About <span className="text-[#525C4F]">Your Training.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#525C4F] sm:text-base">
              Better consistency starts with clear structure. Book an initial consultation slot to
              map out your strength, conditioning, self-defence, or trekking preparation goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 bg-[#C8F31D] px-7 py-4 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312]"
              >
                Start Your Fitness Journey
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('certifications')}
                className="inline-flex items-center gap-2 bg-[#111312] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2A2E2B]"
              >
                Verify All Certificates
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-black/15 bg-[#F6F7F4] p-6">
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#525C4F] uppercase">
                Verified Disciplines
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-medium text-[#111312]">
                {COACH_PROFILE.disciplines.map((d) => (
                  <div key={d} className="border-b border-black/10 pb-2">
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
