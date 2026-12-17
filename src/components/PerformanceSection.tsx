import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ENDURANCE_BENCHMARKS, KEY_METRICS } from '../data/coachData';
import AnimatedCounter from './AnimatedCounter';

export type DisciplineTab = 'hybrid' | 'running' | 'cycling' | 'swimming' | 'triathlon';

interface PerformanceSectionProps {
  initialDiscipline?: DisciplineTab;
}

const DISCIPLINE_TABS: { id: DisciplineTab; label: string; index: string; subtitle: string }[] = [
  {
    id: 'hybrid',
    label: 'Hybrid & HYROX',
    index: '01',
    subtitle: 'Barbell strength paired with sleds, ergs, and compromised HYROX running splits.',
  },
  {
    id: 'running',
    label: 'Running',
    index: '02',
    subtitle: 'Road time trials, aerobic threshold pacing, and distance durability.',
  },
  {
    id: 'cycling',
    label: 'Cycling',
    index: '03',
    subtitle: 'Sustained power output, saddle endurance, and climbing cadence.',
  },
  {
    id: 'swimming',
    label: 'Swimming',
    index: '04',
    subtitle: 'Pool lap efficiency, controlled splits, and continuous endurance distance.',
  },
  {
    id: 'triathlon',
    label: 'Triathlon',
    index: '05',
    subtitle: 'Cross-modal conditioning across Sprint, Olympic, 70.3, and endurance tracks.',
  },
];

export default function PerformanceSection({
  initialDiscipline = 'hybrid',
}: PerformanceSectionProps) {
  const [activeTab, setActiveTab] = useState<DisciplineTab>(initialDiscipline);
  const prefersReducedMotion = useReducedMotion();

  const currentTabMeta =
    DISCIPLINE_TABS.find((t) => t.id === activeTab) ?? DISCIPLINE_TABS[0];
  const metrics = ENDURANCE_BENCHMARKS[activeTab];

  return (
    <section
      id="performance-section"
      aria-labelledby="performance-heading"
      className="editorial-grid-light border-t border-black/10 bg-[#F7F6F2] py-20 text-[#090A0A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              03. Hybrid Performance Ledger
            </p>
            <h2
              id="performance-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl lg:text-7xl"
            >
              Measured In Progress.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B4E4B]">
            Fifteen years of athletic consistency led by hybrid strength-endurance benchmarks—with
            supporting telemetry across road running, cycling, swimming, and high-altitude trekking.
          </p>
        </div>

        {/* Career Longevity Counters */}
        <div className="mt-12 grid grid-cols-1 gap-px border border-black/12 bg-black/12 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.id} className="bg-white p-7 sm:p-8">
              <div className="font-display-athletic text-5xl leading-none text-[#090A0A] sm:text-6xl">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                {metric.unit && (
                  <span className="ml-2 text-2xl text-[#4B4E4B]">{metric.unit}</span>
                )}
              </div>
              <p className="mt-3 text-xs font-bold tracking-[0.16em] text-[#090A0A] uppercase">
                {metric.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4B4E4B]">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Discipline Switcher */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 border-b border-black/12 pb-5 sm:flex-row sm:items-center">
            <div role="tablist" aria-label="Endurance discipline selector" className="flex flex-wrap gap-2">
              {DISCIPLINE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#090A0A] text-[#C5F36A]'
                        : 'border border-black/15 bg-white text-[#4B4E4B] hover:border-black hover:text-[#090A0A]'
                    }`}
                  >
                    <span className="mr-2 opacity-65 tabular-nums">{tab.index}</span>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#4B4E4B]">{currentTabMeta.subtitle}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid grid-cols-1 gap-px border border-black/12 bg-black/12 sm:grid-cols-2 lg:grid-cols-4"
            >
              {metrics.map((item) => (
                <div key={item.code} className="flex flex-col justify-between bg-white p-7">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[#4B4E4B] uppercase">
                      <span>{item.code}</span>
                      <span>{item.unitNote}</span>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-[#090A0A]">{item.label}</h3>
                  </div>

                  <div className="mt-8 border-t border-black/10 pt-5">
                    <p className="font-display-athletic text-4xl tracking-tight text-[#090A0A] tabular-nums sm:text-5xl">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
