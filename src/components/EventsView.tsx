import type { PageId } from '../data/portfolioData';
import EventsExperiencesSection from './EventsExperiencesSection';

interface EventsViewProps {
  onNavigate: (page: PageId) => void;
}

export default function EventsView({ onNavigate }: EventsViewProps) {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#0F100F]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
            Events &amp; Experiences
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#0F100F] uppercase sm:text-7xl lg:text-8xl">
            Documented Journey.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555853] sm:text-lg">
            Verified championships, high-altitude base camp treks, and the future hybrid and
            endurance events guiding current preparation.
          </p>
        </div>
      </section>

      <EventsExperiencesSection onNavigate={onNavigate} />
    </div>
  );
}
