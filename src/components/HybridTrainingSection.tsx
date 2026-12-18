import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  HYBRID_TRAINING_PILLARS,
  type HybridTrainingPillar,
} from '../data/portfolioData';

export default function HybridTrainingSection() {
  const [selectedId, setSelectedId] = useState<string>(HYBRID_TRAINING_PILLARS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activePillar: HybridTrainingPillar =
    HYBRID_TRAINING_PILLARS.find((p) => p.id === selectedId) ?? HYBRID_TRAINING_PILLARS[0];

  return (
    <section
      aria-labelledby="hybrid-training-heading"
      className="border-t border-black/10 bg-white py-20 text-[#0F100F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
              03. Hybrid Training
            </p>
            <h2
              id="hybrid-training-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl lg:text-7xl"
            >
              Strength Meets Endurance.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#555853]">
            Five interconnected pillars shaping daily training—uniting functional strength, road
            mileage, HYROX-style conditioning, multisport exploration, and mountain endurance.
          </p>
        </div>

        {/* Interactive Split Layout (No Generic Service Grid) */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left 5 Columns: Curated Editorial Category List */}
          <div className="flex flex-col justify-between divide-y divide-black/12 border-t border-b border-black/12 lg:col-span-5">
            {HYBRID_TRAINING_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  aria-expanded={isSelected}
                  className={`group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#F7F6F2] px-4'
                      : 'px-2 hover:bg-[#F7F6F2]/70 hover:px-4'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#555853] uppercase tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="font-display-athletic mt-1 text-3xl leading-none text-[#0F100F] uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#555853]">{pillar.subtitle}</p>
                  </div>

                  <span
                    className={`mt-2 h-2.5 w-2.5 shrink-0 transition-colors ${
                      isSelected ? 'bg-[#4F6328]' : 'border border-black/25 bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Editorial Photography & Pillar Breakdown */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activePillar.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="flex h-full flex-col justify-between border border-black/12 bg-[#F7F6F2]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEBE5]">
                  <img
                    src={activePillar.imageSrc}
                    alt={activePillar.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02] ${
                      activePillar.isGrayscale ? 'grayscale contrast-110' : ''
                    } ${
                      activePillar.id === 'strength-conditioning' ||
                      activePillar.id === 'hybrid-fitness'
                        ? 'object-top'
                        : ''
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0F100F]/75 via-[#0F100F]/15 to-transparent"
                  />
                  <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-8">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5F36A] uppercase tabular-nums">
                      Discipline {activePillar.index}
                    </p>
                    <h3 className="font-display-athletic mt-1 text-4xl leading-none text-white uppercase sm:text-5xl">
                      {activePillar.title}
                    </h3>
                  </div>
                </div>

                <div className="p-7 sm:p-9">
                  <p className="text-base leading-relaxed text-[#1D1F1D]">
                    {activePillar.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-black/12 pt-5 sm:grid-cols-2">
                    {activePillar.pillars.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-center justify-between border-b border-black/10 pb-2 text-xs font-semibold text-[#0F100F]"
                      >
                        <span>{focus}</span>
                        <span className="text-[#4F6328]">—</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
