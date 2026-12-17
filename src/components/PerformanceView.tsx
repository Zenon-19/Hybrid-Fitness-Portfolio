import DisciplinesShowcase from './DisciplinesShowcase';
import PerformanceSection, { type DisciplineTab } from './PerformanceSection';

interface PerformanceViewProps {
  initialDiscipline: DisciplineTab;
  onSelectDiscipline: (discipline?: DisciplineTab) => void;
}

export default function PerformanceView({
  initialDiscipline,
  onSelectDiscipline,
}: PerformanceViewProps) {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#090A0A]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            Performance · Hybrid &amp; Endurance Telemetry
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#090A0A] uppercase sm:text-7xl lg:text-8xl">
            Measured In Progress.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4B4E4B] sm:text-lg">
            Hybrid strength-endurance benchmarks led by HYROX and compromised running splits,
            alongside supporting cycling, swimming, and multi-sport telemetry.
          </p>
        </div>
      </section>

      <PerformanceSection key={initialDiscipline} initialDiscipline={initialDiscipline} />

      <DisciplinesShowcase
        onExploreDiscipline={(_page, discipline) => {
          onSelectDiscipline(discipline);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
