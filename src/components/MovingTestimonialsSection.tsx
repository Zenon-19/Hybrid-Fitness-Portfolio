import {
  APPROVED_TESTIMONIALS,
  ATHLETE_MOVING_REFLECTIONS,
  type EditorialNoteOrTestimonial,
} from '../data/portfolioData';

function ReflectionCard({ item }: { item: EditorialNoteOrTestimonial }) {
  return (
    <article className="flex w-[330px] shrink-0 flex-col justify-between border border-black/12 bg-white p-7 sm:w-[400px]">
      <blockquote className="font-editorial-serif text-xl leading-snug italic text-[#0F100F] sm:text-2xl">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      <div className="mt-6 border-t border-black/10 pt-4">
        <p className="text-xs font-bold tracking-[0.14em] text-[#0F100F] uppercase">
          {item.author}
        </p>
        <p className="mt-1 text-[11px] font-medium text-[#555853]">{item.context}</p>
      </div>
    </article>
  );
}

export default function MovingTestimonialsSection() {
  const hasExternalTestimonials = APPROVED_TESTIMONIALS.length > 0;
  const items = hasExternalTestimonials ? APPROVED_TESTIMONIALS : ATHLETE_MOVING_REFLECTIONS;

  return (
    <section
      aria-labelledby="moving-testimonials-heading"
      className="editorial-grid-bone border-t border-black/10 bg-[#EDEBE5] py-20 text-[#0F100F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-black/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
              06. {hasExternalTestimonials ? 'Verified Endorsements' : 'Athlete Perspective'}
            </p>
            <h2
              id="moving-testimonials-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl"
            >
              {hasExternalTestimonials ? 'Voices From The Field.' : 'Principles In Motion.'}
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#555853] sm:text-sm">
            {hasExternalTestimonials
              ? 'Supplied peer and coach perspectives · Hover any card to pause.'
              : 'Authentic notes grounded in verified training milestones · Hover to pause.'}
          </p>
        </div>
      </div>

      <div className="marquee-container mt-10 overflow-hidden">
        <div className="marquee-track-slow gap-6 px-3">
          <div className="flex gap-6">
            {items.map((item) => (
              <ReflectionCard key={`a-${item.id}`} item={item} />
            ))}
          </div>
          <div className="flex gap-6" aria-hidden="true">
            {items.map((item) => (
              <ReflectionCard key={`b-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
