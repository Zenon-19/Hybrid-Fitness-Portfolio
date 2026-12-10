import { ArrowUpRight, MessageSquarePlus, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { useStudio } from '../context/StudioContext';

export default function TestimonialsSection() {
  const { studio, openStudioManager } = useStudio();
  const testimonials = studio.testimonials;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-black/10 bg-[#F6F7F4] py-20 text-[#111312] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              04. Client Progress &amp; Student Voices
            </p>
            <h2
              id="testimonials-heading"
              className="font-editorial mt-2 text-3xl leading-[1.08] font-medium tracking-tight text-[#111312] sm:text-5xl"
            >
              Built With Real Everyday Discipline.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openStudioManager('testimonials')}
            className="bracket-frame inline-flex shrink-0 items-center gap-2 border border-black/25 bg-white px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Student Testimonial
          </button>
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.08, 0.24) }}
                className="flex flex-col justify-between border border-black/15 bg-white p-7"
              >
                <div>
                  <Quote className="h-5 w-5 text-[#2D4A22]" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-[#2A2F28] sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-black/10 pt-4">
                  <p className="font-editorial text-xl font-semibold text-[#111312]">
                    {item.clientName}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-[#525C4F]">
                    <span className="font-semibold text-[#2D4A22]">{item.program}</span>
                    {item.timeframe && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.timeframe}</span>
                      </>
                    )}
                    {item.outcome && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#111312]">{item.outcome}</span>
                      </>
                    )}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                track: 'Personal Coaching · Safdarjung Enclave',
                title: 'Strength & Fat Loss Client Story Slot',
                note: 'Space reserved for verified student transformations, routine notes, and progress feedback.',
              },
              {
                track: 'Martial Arts & Self-Defence · Ages 10+',
                title: 'Combat & Youth Discipline Story Slot',
                note: 'Space reserved for Taekwondo learners, Thrust Martial Arts Academy students, and parents.',
              },
              {
                track: 'Trekking Preparation · High Altitude',
                title: 'Himalayan & Online Client Story Slot',
                note: 'Space reserved for verified trekkers and remote online conditioning trainees.',
              },
            ].map((slot, index) => (
              <motion.div
                key={slot.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="flex flex-col justify-between border border-dashed border-black/25 bg-white p-7"
              >
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#2D4A22] uppercase">
                    {slot.track}
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-medium text-[#111312]">
                    {slot.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#525C4F]">{slot.note}</p>
                </div>

                <button
                  type="button"
                  onClick={() => openStudioManager('testimonials')}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#111312] uppercase transition-colors hover:text-[#2D4A22]"
                >
                  Publish Verified Review
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
