import { ArrowRight, Award, Camera, Check, Compass, Dumbbell, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { useStudio } from '../context/StudioContext';
import {
  COACHING_PHILOSOPHY,
  COACH_PROFILE,
  KEY_METRICS,
  type PageId,
} from '../data/coachData';
import AnimatedCounter from './AnimatedCounter';
import LaurelWreath from './LaurelWreath';

interface AboutViewProps {
  onNavigate: (page: PageId, prefillService?: string) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const { studio, openStudioManager } = useStudio();
  const portraitPhoto = studio.mediaItems.find((item) => item.slot === 'portrait');

  return (
    <div className="bg-white text-[#111312]">
      {/* Header Spread */}
      <section className="hairline-crosshair-light border-b border-black/10 bg-[#F6F7F4] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-8">
            <div className="mb-8 flex flex-wrap gap-6">
              <LaurelWreath year="2015" title="Delhi Olympic Gold" subtitle="Taekwondo U-74kg" />
              <LaurelWreath year="2017" title="National Bronze" subtitle="10th Open National" />
              <LaurelWreath year="2019" title="Kukkiwon 1st Dan" subtitle="Black Belt HQ" />
            </div>

            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              01. About Suraj Kanojiya
            </p>
            <h1 className="font-editorial mt-3 max-w-4xl text-5xl leading-[1.0] font-semibold tracking-tight text-[#111312] sm:text-6xl lg:text-7xl">
              Athlete. Martial Artist. <span className="text-[#525C4F]">Everyday Coach.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#2A2F28] sm:text-xl">
              {COACH_PROFILE.aboutIntroLead}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#525C4F]">
              {COACH_PROFILE.aboutIntroBody}
            </p>
          </div>

          {/* Dedicated Profile Portrait Slot */}
          <div className="lg:col-span-4">
            <div className="bracket-frame border border-black/15 bg-white p-4">
              {portraitPhoto ? (
                <img
                  src={portraitPhoto.url}
                  alt={portraitPhoto.caption || 'Suraj Kanojiya — Hybrid Fitness Coach'}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[3/4] flex-col items-center justify-center border border-dashed border-black/25 bg-[#F6F7F4] p-6 text-center">
                  <Camera className="h-8 w-8 text-[#525C4F]" aria-hidden="true" />
                  <p className="font-editorial mt-3 text-xl font-medium text-[#111312]">
                    Coach Portrait Space
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#525C4F]">
                    Dedicated studio profile frame ready for Suraj Kanojiya’s official portrait
                    photograph.
                  </p>
                  <button
                    type="button"
                    onClick={() => openStudioManager('media', 'portrait')}
                    className="mt-4 border border-black/25 bg-white px-4 py-2 text-[11px] font-bold tracking-wider text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
                  >
                    Upload Portrait Photo
                  </button>
                </div>
              )}
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#525C4F] uppercase">
                <span>{COACH_PROFILE.fullName}</span>
                <span>{COACH_PROFILE.locationShort}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Dossier */}
      <section className="hairline-crosshair-light bg-white py-16 text-[#111312] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="bracket-frame border border-black/15 bg-[#F6F7F4] p-8">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                Profile Dossier
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#111312]">
                Three Roles, One Discipline
              </h2>

              <dl className="mt-6 space-y-5 border-t border-black/10 pt-5 text-sm">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Primary Identity
                  </dt>
                  <dd className="mt-1 font-semibold text-[#111312]">
                    {COACH_PROFILE.brandTitle}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Base Location
                  </dt>
                  <dd className="mt-1 font-semibold text-[#111312]">
                    {COACH_PROFILE.locationFull}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Previous Academy Association
                  </dt>
                  <dd className="mt-1 font-semibold text-[#111312]">
                    {COACH_PROFILE.previousAcademy}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Training Eligibility
                  </dt>
                  <dd className="mt-1 font-semibold text-[#111312]">
                    {COACH_PROFILE.eligibilityAge}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                    Skill Levels Coached
                  </dt>
                  <dd className="mt-1 font-medium text-[#111312]">
                    {COACH_PROFILE.skillLevels.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#111312] sm:text-4xl">
                15+ Years on the Mat &amp; Under the Bar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2A2F28]">
                {COACH_PROFILE.coachingNarrative}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#525C4F]">
                Competing across Delhi State Taekwondo Championships, winning Gold at the Delhi
                Olympic Games (2015), securing a National Bronze Medal (2017), and earning a
                Kukkiwon 1st Dan Black Belt built an uncompromising respect for consistency,
                footwork, recovery, and injury prevention. Reaching Everest Base Camp (5,364m) and
                Kala Patthar (5,644m) expanded that athletic framework into long-duration endurance
                and mountain conditioning.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Shield,
                  title: 'Martial Arts & Self-Defence',
                  copy: 'Technical kicking, crisp punching mechanics, defensive awareness, timing, and athletic composure suited for beginners and athletes alike.',
                },
                {
                  icon: Dumbbell,
                  title: 'Strength & Recomposition',
                  copy: 'Structured hypertrophy, progressive resistance work, and realistic sports nutrition guidance tailored to sustainable fat loss and lean strength.',
                },
                {
                  icon: Compass,
                  title: 'Trekking & Endurance Prep',
                  copy: 'Aerobic engine building, lower-body resilience, and pack-carry conditioning grounded in real Everest Region high-altitude experience.',
                },
                {
                  icon: Award,
                  title: 'Certified Coaching Rigor',
                  copy: 'Backed by formal Personal Trainer and Sports Nutrition credentials—zero crash diets, zero guesswork.',
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className="border border-black/15 bg-[#F6F7F4] p-6"
                  >
                    <Icon className="h-5 w-5 text-[#111312]" aria-hidden="true" />
                    <h3 className="font-editorial mt-3 text-xl font-semibold text-[#111312]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525C4F]">{card.copy}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-black/10 bg-[#F6F7F4] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.id} className="border-t border-black/15 pt-5">
              <div className="font-athletic text-4xl font-bold text-[#111312] sm:text-5xl">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-[#2D4A22] uppercase">
                {metric.label}
              </p>
              <p className="mt-2 text-sm text-[#525C4F]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy & Priorities */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                Coaching Priorities
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#111312] sm:text-5xl">
                Built Around Real Schedules
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#525C4F] sm:text-base">
                Whether stepping onto a gym floor for the first time, building discipline from age
                10+, or sharpening conditioning before competition or high-altitude treks, every
                session balances safety with measurable progression.
              </p>

              <div className="mt-8 border border-black/15 bg-[#F6F7F4] p-6">
                <h3 className="font-mono text-xs font-bold tracking-wider text-[#111312] uppercase">
                  Specialisations
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {COACH_PROFILE.disciplines.map((d) => (
                    <div key={d} className="flex items-center gap-2 text-sm text-[#111312]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#2D4A22]" aria-hidden="true" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {COACHING_PHILOSOPHY.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="flex flex-col justify-between border border-black/15 bg-[#F6F7F4] p-6"
                >
                  <div>
                    <span className="font-mono bg-[#C8F31D] px-2 py-0.5 text-xs font-bold text-[#111312]">
                      {item.number}
                    </span>
                    <h3 className="font-editorial mt-3 text-2xl font-medium text-[#111312]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525C4F]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-black/15 bg-[#F6F7F4] p-8">
            <div>
              <h3 className="font-editorial text-3xl font-medium text-[#111312]">
                Ready to Start Your Coaching Plan?
              </h3>
              <p className="mt-1 text-sm text-[#525C4F]">
                Available for in-person training in Safdarjung Enclave, New Delhi and structured
                online coaching.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('coaching')}
                className="inline-flex items-center bg-[#111312] px-5 py-3 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#2A2E2B]"
              >
                Explore Services
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 bg-[#C8F31D] px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312]"
              >
                Book an Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
