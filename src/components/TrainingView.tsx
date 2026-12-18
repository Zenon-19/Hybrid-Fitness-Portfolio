import { HYBRID_TRAINING_PILLARS } from '../data/portfolioData';
import HybridTrainingSection from './HybridTrainingSection';

export default function TrainingView() {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#0F100F]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
            Training · Hybrid Philosophy
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#0F100F] uppercase sm:text-7xl lg:text-8xl">
            Hybrid Training.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555853] sm:text-lg">
            Daily work spanning road running, strength conditioning, HYROX-style functional circuits,
            multisport exploration, and high-altitude endurance preparation.
          </p>
        </div>
      </section>

      <HybridTrainingSection />

      {/* Editorial Monograph Overview of All Five Categories */}
      <section className="editorial-grid-bone border-t border-black/10 bg-[#EDEBE5] py-20 text-[#0F100F] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-black/12 pb-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#555853] uppercase">
              Complete Training Structure
            </p>
            <h2 className="font-display-athletic mt-3 text-4xl leading-none text-[#0F100F] uppercase sm:text-5xl">
              Five Pillars In Motion.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-black/12 border-b border-black/12">
            {HYBRID_TRAINING_PILLARS.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#555853] uppercase tabular-nums">
                    {item.index} · {item.subtitle}
                  </span>
                  <h3 className="font-display-athletic mt-2 text-3xl text-[#0F100F] uppercase">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#1D1F1D] lg:col-span-5">
                  {item.description}
                </p>

                <div className="text-xs font-semibold text-[#555853] lg:col-span-3 lg:text-right">
                  {item.pillars.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
