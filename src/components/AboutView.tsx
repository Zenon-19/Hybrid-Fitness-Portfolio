import { ArrowUpRight } from 'lucide-react';
import {
  COACHING_PHILOSOPHY,
  COACH_PROFILE,
  EDITORIAL_IMAGES,
  type PageId,
} from '../data/coachData';
import AchievementsCertificatesSection from './AchievementsCertificatesSection';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#090A0A]">
      {/* Page Hero */}
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            About · Athlete Identity
          </p>
          <h1 className="font-display-athletic mt-3 max-w-5xl text-6xl leading-[0.9] text-[#090A0A] uppercase sm:text-7xl lg:text-8xl">
            {COACH_PROFILE.fullName}.
          </h1>
          <p className="font-editorial-serif mt-6 max-w-3xl text-2xl leading-snug italic text-[#4B4E4B] sm:text-3xl">
            &ldquo;{COACH_PROFILE.philosophyQuote}&rdquo;
          </p>
        </div>
      </section>

      {/* Biography Split */}
      <section className="border-b border-black/10 bg-white py-20 text-[#090A0A] sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-black/12 bg-[#EDEBE5]">
              <img
                src={EDITORIAL_IMAGES.athletePortrait}
                alt={`${COACH_PROFILE.fullName} endurance athlete portrait`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top grayscale contrast-115"
              />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-black/12 pt-3 text-xs font-semibold tracking-[0.14em] text-[#4B4E4B] uppercase">
              <span>{COACH_PROFILE.locationFull}</span>
              <span>Age 10+ Coaching</span>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-display-athletic text-4xl leading-none text-[#090A0A] uppercase sm:text-5xl">
                The Journey Is The Achievement.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#171919] sm:text-lg">
                <p>{COACH_PROFILE.aboutIntroLead}</p>
                <p>{COACH_PROFILE.aboutIntroBody}</p>
                <p>{COACH_PROFILE.coachingNarrative}</p>
              </div>
            </div>

            <div className="border-t border-black/12 pt-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                10 Core Athletic &amp; Performance Disciplines
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {COACH_PROFILE.disciplines.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between border border-black/12 bg-[#F7F6F2] px-4 py-3 text-xs font-semibold text-[#090A0A]"
                  >
                    <span>{item}</span>
                    <span className="text-[#4B4E4B] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="bg-[#EDEBE5] py-20 text-[#090A0A] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-black/12 pb-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              Training Ethos
            </p>
            <h2 className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl">
              Built On Four Principles.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px border border-black/12 bg-black/12 md:grid-cols-2">
            {COACHING_PHILOSOPHY.map((item) => (
              <div key={item.number} className="bg-white p-8 sm:p-10">
                <span className="text-xs font-bold tracking-[0.18em] text-[#4B4E4B] uppercase tabular-nums">
                  Principle {item.number}
                </span>
                <h3 className="font-display-athletic mt-3 text-3xl text-[#090A0A] uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B4E4B]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-black/12 bg-white p-7">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#090A0A] uppercase">
                Explore Hybrid Training &amp; Arenas
              </p>
              <p className="mt-1 text-sm text-[#4B4E4B]">
                Review weekly hybrid strength splits, HYROX engine blocks, and competitive career
                milestones.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('racing')}
                className="border border-black/25 bg-[#F7F6F2] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#090A0A] uppercase transition-colors hover:border-black"
              >
                Arenas &amp; Honours
              </button>
              <button
                type="button"
                onClick={() => onNavigate('training')}
                className="inline-flex items-center gap-2 bg-[#090A0A] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
              >
                Hybrid Coaching
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <AchievementsCertificatesSection surface="light" />
    </div>
  );
}
