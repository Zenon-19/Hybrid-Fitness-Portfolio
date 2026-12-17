import { ArrowUpRight } from 'lucide-react';
import { COACHING_SERVICES, type PageId } from '../data/coachData';
import ClientStoriesSlider from './ClientStoriesSlider';
import TrainingBlueprintLab from './TrainingBlueprintLab';
import TrainingOverviewSection from './TrainingOverviewSection';

interface TrainingViewProps {
  onNavigate: (page: PageId, prefillService?: string, prefillNote?: string) => void;
}

export default function TrainingView({ onNavigate }: TrainingViewProps) {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#090A0A]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            Training · Hybrid Conditioning &amp; Coaching
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#090A0A] uppercase sm:text-7xl lg:text-8xl">
            The Work Nobody Sees.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4B4E4B] sm:text-lg">
            Hybrid strength and engine splits uniting barbell progression, HYROX erg conditioning,
            and structured 1-on-1 coaching backed by certified Personal Training &amp; Sports
            Nutrition credentials.
          </p>
        </div>
      </section>

      <TrainingOverviewSection />

      {/* Coaching Tracks on Warm Stone */}
      <section className="editorial-grid-bone border-t border-black/10 bg-[#EDEBE5] py-20 text-[#090A0A] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-black/12 pb-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              Structured Coaching Tracks
            </p>
            <h2 className="font-display-athletic mt-3 text-5xl leading-[0.95] text-[#090A0A] uppercase sm:text-6xl">
              Personal &amp; Hybrid Programs.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {COACHING_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col border border-black/12 bg-white"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EDEBE5]">
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase tabular-nums">
                      Track {service.index} · {service.trainingFormat}
                    </span>
                    <h3 className="font-display-athletic mt-2 text-3xl leading-none text-[#090A0A] uppercase">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#171919]">
                      {service.shortDescription}
                    </p>
                    <p className="mt-3 text-xs text-[#4B4E4B]">
                      <strong className="text-[#090A0A]">For:</strong> {service.suitableAudience}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
                    <span className="text-[11px] font-medium text-[#4B4E4B]">
                      {service.focusAreas.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.title)}
                      className="inline-flex shrink-0 items-center gap-1.5 bg-[#090A0A] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <TrainingBlueprintLab onApplyBlueprint={onNavigate} />
          </div>
        </div>
      </section>

      <ClientStoriesSlider onEnquire={onNavigate} />
    </div>
  );
}
