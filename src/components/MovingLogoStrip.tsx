import {
  SPORTS_EXPERIENCE_LOGOS,
  type LogoStripItem,
} from '../data/portfolioData';

function MonochromeWordmarkIcon({ id }: { id: string }) {
  switch (id) {
    case 'hyrox':
      return (
        <svg viewBox="0 0 36 28" className="h-5 w-7 shrink-0" aria-hidden="true">
          <path d="M2 3H8V11H14V3H20V25H14V16H8V25H2V3Z" fill="currentColor" />
          <path
            d="M22 3L27.5 14L22 25H27L30 18.5L33 25H36L31.5 14L36 3H31.5L30 9.5L27 3H22Z"
            fill="#4F6328"
          />
        </svg>
      );
    case 'ironman':
      return (
        <svg viewBox="0 0 32 28" className="h-5 w-6 shrink-0" aria-hidden="true">
          <circle cx="16" cy="5.5" r="3" fill="#4F6328" />
          <path
            d="M4 25L9 10H14L16 17L18 10H23L28 25H23L20.5 15.5L16 24L11.5 15.5L9 25H4Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'navy-marathon':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="14" cy="7" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="14" y1="9.2" x2="14" y2="23" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 17C7.5 21 10.5 23 14 23C17.5 23 20.5 21 22 17" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="9" y1="13" x2="19" y2="13" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'soul-ultra':
      return (
        <svg viewBox="0 0 28 28" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="14" cy="14" r="5" fill="none" stroke="#4F6328" strokeWidth="1.7" />
        </svg>
      );
    case 'base-camp':
    case 'trekking':
      return (
        <svg viewBox="0 0 32 28" className="h-5 w-6 shrink-0" aria-hidden="true">
          <path
            d="M3 23L12 7L19 17L24 10L30 23H3Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M10 23L16 14L22 23" fill="none" stroke="#4F6328" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 26 26" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <polygon
            points="9,2 17,2 24,9 24,17 17,24 9,24 2,17 2,9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect x="9.5" y="9.5" width="7" height="7" fill="currentColor" />
        </svg>
      );
  }
}

function StripTile({ item }: { item: LogoStripItem }) {
  return (
    <div className="flex shrink-0 items-center gap-4 border-r border-black/10 px-7 py-5 sm:px-9">
      <MonochromeWordmarkIcon id={item.id} />
      <div className="whitespace-nowrap">
        <p className="font-display-athletic text-2xl leading-none tracking-wide text-[#0F100F] uppercase">
          {item.name}
        </p>
        <p className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-[#555853] uppercase">
          {item.context}
        </p>
      </div>
    </div>
  );
}

export default function MovingLogoStrip() {
  return (
    <section
      aria-label="Athletic disciplines, documented organizations, and endurance formats"
      className="border-b border-black/10 bg-white text-[#0F100F]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-b border-black/10 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-[#555853] uppercase sm:px-6 lg:px-8">
        <span>Athletic Disciplines &amp; Documented Milestones</span>
        <span className="text-[10px] font-medium tracking-[0.12em]">
          Reference formats &amp; verified organizations · Hover to pause
        </span>
      </div>

      <div className="marquee-container relative overflow-hidden">
        <div className="marquee-track">
          {/* Primary sequence */}
          <div className="flex items-center">
            {SPORTS_EXPERIENCE_LOGOS.map((item) => (
              <StripTile key={`a-${item.id}`} item={item} />
            ))}
          </div>
          {/* Duplicate seamless loop sequence */}
          <div className="flex items-center" aria-hidden="true">
            {SPORTS_EXPERIENCE_LOGOS.map((item) => (
              <StripTile key={`b-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
