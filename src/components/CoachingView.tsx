import { ArrowUpRight, CheckCircle2, MapPin, Shield, Users } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COACHING_IMAGES,
  COACHING_SERVICES,
  COACH_PROFILE,
  type PageId,
} from '../data/coachData';
import TestimonialsSection from './TestimonialsSection';
import TrainingBlueprintLab from './TrainingBlueprintLab';

interface CoachingViewProps {
  onNavigate: (page: PageId, prefillService?: string, prefillNote?: string) => void;
}

export default function CoachingView({ onNavigate }: CoachingViewProps) {
  return (
    <div className="bg-white text-[#111312]">
      <section className="hairline-crosshair-light border-b border-black/10 bg-[#F6F7F4] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              03. Coaching Programs &amp; Services
            </p>
            <h1 className="font-editorial mt-3 max-w-4xl text-5xl leading-[1.0] font-semibold tracking-tight text-[#111312] [text-wrap:balance] sm:text-6xl lg:text-7xl">
              Structured Coaching <span className="text-[#525C4F]">For Every Stage.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525C4F] sm:text-lg">
              Whether training 1-on-1 in Safdarjung Enclave, New Delhi or following an online
              hybrid program, every plan adapts to your current ability, schedule, and long-term
              goals.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-black/10 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#111312]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Age Eligibility
                  </p>
                  <p className="text-sm font-semibold text-[#111312]">
                    {COACH_PROFILE.eligibilityAge}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#111312]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Levels Welcome
                  </p>
                  <p className="text-sm font-semibold text-[#111312]">
                    {COACH_PROFILE.skillLevels.join(' · ')}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#111312]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Formats
                  </p>
                  <p className="text-sm font-semibold text-[#111312]">
                    In-Person (New Delhi) &amp; Online
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bracket-frame overflow-hidden border border-black/15 bg-[#ECEEE9] p-2">
              <img
                src={COACHING_IMAGES.personal}
                alt="1-on-1 hybrid personal coaching session in a sunlit performance gym"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TrainingBlueprintLab onApplyBlueprint={onNavigate} />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {COACHING_SERVICES.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                className="group flex flex-col justify-between overflow-hidden border border-black/15 bg-[#F6F7F4] transition-colors hover:border-black"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/10 bg-[#ECEEE9]">
                    <img
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 pt-10 pb-3.5 text-white">
                      <span className="font-mono bg-[#C8F31D] px-2 py-0.5 text-[11px] font-bold tracking-wider text-[#111312]">
                        {service.index} · COACHING TRACK
                      </span>
                      <span className="font-mono text-[11px] font-medium tracking-wider uppercase">
                        {service.trainingFormat.split('·')[0].trim()}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-8">
                    <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#111312] sm:text-4xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#2A2F28] sm:text-base">
                      {service.shortDescription}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-black/10 pt-5 text-sm">
                      <div>
                        <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                          Suitable For
                        </dt>
                        <dd className="mt-1 font-medium text-[#111312]">
                          {service.suitableAudience}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                          Training Format
                        </dt>
                        <dd className="mt-1 font-medium text-[#111312]">
                          {service.trainingFormat}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-black/10 pt-4">
                      {service.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-1.5 text-xs font-medium text-[#2A2F28]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#2D4A22]"
                            aria-hidden="true"
                          />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 pb-7 sm:px-8 sm:pb-8">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', service.title)}
                    className="inline-flex w-full items-center justify-between border border-black/20 bg-white px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#111312] hover:text-white"
                  >
                    <span>Discuss Your Goals</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}

            {/* Combat & Self-Defence Deep-Dive */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col justify-between overflow-hidden border border-black bg-[#F3F8E3]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/15 bg-[#ECEEE9]">
                  <img
                    src={COACHING_IMAGES.martialArts}
                    alt="Taekwondo black belt focus-pad kicking drill in a modern training studio"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-6 pt-10 pb-3.5 text-white">
                    <span className="font-mono bg-[#111312] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#C8F31D]">
                      SPECIALISATION · COMBAT ARTS
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase">
                      Kukkiwon 1st Dan
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#111312] sm:text-4xl">
                    Martial Arts &amp; Self-Defence Training
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#2A2F28] sm:text-base">
                    Grounded in over a decade of coaching experience including Thrust Martial Arts
                    Academy, this track teaches authentic Taekwondo kicking mechanics, punching
                    accuracy, footwork, situational awareness, and practical self-defence.
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-black/15 pt-5 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                        Who It Is For
                      </dt>
                      <dd className="mt-1 font-medium text-[#111312]">
                        Youth (10+), working professionals, women seeking practical self-defence
                        &amp; aspiring Taekwondo athletes
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                        Available As
                      </dt>
                      <dd className="mt-1 font-medium text-[#111312]">
                        1-on-1 Personal Coaching, Small Group Sessions &amp; On-Site Workshops
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-7 pb-7 sm:px-8 sm:pb-8">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Personal Coaching')}
                  className="inline-flex w-full items-center justify-between bg-[#C8F31D] px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312]"
                >
                  <span>Enquire About Martial Arts Coaching</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}
