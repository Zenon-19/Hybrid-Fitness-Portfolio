import { ArrowUpRight } from 'lucide-react';
import {
  EDITORIAL_IMAGES,
  WEEKLY_TRAINING_SNAPSHOT,
  type PageId,
} from '../data/coachData';

interface TrainingOverviewSectionProps {
  onNavigate?: (page: PageId) => void;
}

export default function TrainingOverviewSection({ onNavigate }: TrainingOverviewSectionProps) {
  const volumeBlocks = [
    {
      code: 'TRN-01',
      label: 'Weekly Hybrid Volume',
      value: WEEKLY_TRAINING_SNAPSHOT.totalVolume,
      note: WEEKLY_TRAINING_SNAPSHOT.weekLabel,
    },
    {
      code: 'TRN-02',
      label: 'Barbell & Sled Strength',
      value: WEEKLY_TRAINING_SNAPSHOT.strengthBlocks,
      note: 'Compound Power & Carries',
    },
    {
      code: 'TRN-03',
      label: 'Compromised Run & HYROX',
      value: WEEKLY_TRAINING_SNAPSHOT.runningDistance,
      note: 'Threshold Pace & Stations',
    },
    {
      code: 'TRN-04',
      label: 'Aerobic Support Volume',
      value: WEEKLY_TRAINING_SNAPSHOT.aerobicFlushDistance,
      note: 'Low-Impact Bike & Swim Flush',
    },
  ];

  return (
    <section
      aria-labelledby="training-heading"
      className="editorial-grid-light border-t border-black/10 bg-[#F7F6F2] py-20 text-[#090A0A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              06. Daily Hybrid Discipline
            </p>
            <h2
              id="training-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              The Work Nobody Sees.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B4E4B]">
            Weekly hybrid conditioning balance uniting barbell strength blocks, sled ergs, and
            compromised running ahead of secondary aerobic volume.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="grid grid-cols-1 gap-px border border-black/12 bg-black/12 sm:grid-cols-2">
              {volumeBlocks.map((block) => (
                <div key={block.code} className="bg-white p-7">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#4B4E4B] uppercase">
                    {block.code} · {block.note}
                  </p>
                  <p className="mt-3 text-sm font-medium text-[#171919]">{block.label}</p>
                  <div className="mt-6">
                    <p className="font-display-athletic text-4xl text-[#090A0A] tabular-nums sm:text-5xl">
                      {block.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border border-black/12 bg-white p-7">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#090A0A] uppercase">
                Current Focus &amp; Preparation
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4B4E4B]">
                {WEEKLY_TRAINING_SNAPSHOT.focusNote}
              </p>

              {onNavigate && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('training')}
                    className="inline-flex items-center gap-2 bg-[#090A0A] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
                  >
                    Explore Coaching &amp; Split Lab
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="relative aspect-[4/3] overflow-hidden border border-black/12 bg-white">
              <img
                src={EDITORIAL_IMAGES.trainingStudio}
                alt="Minimalist strength training studio lit by sharp morning window shaft"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-[#090A0A]/85 to-transparent p-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C5F36A] uppercase">
                  Structural Strength
                </p>
                <p className="mt-1 text-xs text-white">
                  Force production protecting multi-hour endurance joints.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden border border-black/12 bg-white">
              <img
                src={EDITORIAL_IMAGES.athleteGymConditioning}
                alt="Suraj Kanojiya conditioning session on studio gym floor"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover grayscale contrast-120"
              />
              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-[#090A0A]/85 to-transparent p-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C5F36A] uppercase">
                  New Delhi Base
                </p>
                <p className="mt-1 text-xs text-white">
                  Floor conditioning · Safdarjung Enclave, New Delhi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
