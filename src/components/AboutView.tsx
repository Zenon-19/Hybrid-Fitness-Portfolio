import { ATHLETE_MEDIA, ATHLETE_PROFILE, type PageId } from '../data/portfolioData';
import AboutSection from './AboutSection';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#0F100F]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
            About · Athlete Profile
          </p>
          <h1 className="font-display-athletic mt-3 max-w-4xl text-6xl leading-[0.9] text-[#0F100F] uppercase sm:text-7xl lg:text-8xl">
            {ATHLETE_PROFILE.fullName}.
          </h1>
          <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-[#555853] uppercase">
            {ATHLETE_PROFILE.identityLine}
          </p>
        </div>
      </section>

      <AboutSection showCta={false} />

      <section className="border-t border-black/10 bg-white py-20 text-[#0F100F] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-black/12 bg-[#EDEBE5] p-3">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={ATHLETE_MEDIA.portraitOutdoor}
                  alt="Suraj Kanojiya outdoor portrait in New Delhi"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#555853] uppercase">
              Looking Ahead
            </p>
            <h2 className="font-display-athletic mt-3 text-4xl leading-none text-[#0F100F] uppercase sm:text-5xl">
              Explore Training, Documented Events &amp; Verified Records.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#555853]">
              Everything presented on this site reflects real training work, documented tournament
              records, verified qualifications, and future endurance goals.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('training')}
                className="bg-[#0F100F] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#1D1F1D]"
              >
                Hybrid Training
              </button>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="border border-black/25 bg-[#F7F6F2] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0F100F] uppercase transition-colors hover:border-black"
              >
                Events &amp; Experiences
              </button>
              <button
                type="button"
                onClick={() => onNavigate('certificates')}
                className="border border-black/25 bg-[#F7F6F2] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0F100F] uppercase transition-colors hover:border-black"
              >
                Certificates
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
