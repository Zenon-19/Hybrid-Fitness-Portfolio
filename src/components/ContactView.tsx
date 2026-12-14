import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Settings2,
  Youtube,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useStudio } from '../context/StudioContext';
import {
  COACHING_SERVICES,
  COACH_PROFILE,
  CONTACT_CONFIG,
  FITNESS_GOALS_OPTIONS,
} from '../data/coachData';
import type { AvailabilityDaySummary } from '../types/studio';
import LocationMap from './LocationMap';

interface ContactViewProps {
  prefilledService?: string;
  prefilledNote?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  preferredService: string;
  trainingPreference: string;
  preferredDate?: string;
  preferredSlot?: string;
}

export default function ContactView({ prefilledService, prefilledNote }: ContactViewProps) {
  const { studio, openStudioManager } = useStudio();
  const channels = studio.channels;

  const activeEmail = channels.email ?? CONTACT_CONFIG.email;
  const activePhone =
    channels.phoneDisplay ?? channels.whatsappNumber ?? CONTACT_CONFIG.phoneDisplay;
  const whatsappHref = channels.whatsappNumber
    ? `https://wa.me/${channels.whatsappNumber.replace(/[^\d]/g, '')}`
    : CONTACT_CONFIG.whatsappUrl;
  const activeInstagram = channels.instagram ?? CONTACT_CONFIG.socials.instagram;
  const activeFacebook = channels.facebook ?? CONTACT_CONFIG.socials.facebook;
  const activeYoutube = channels.youtube ?? CONTACT_CONFIG.socials.youtube;

  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState(FITNESS_GOALS_OPTIONS[0]);
  const [preferredService, setPreferredService] = useState(
    prefilledService || COACHING_SERVICES[0].title
  );
  const [trainingPreference, setTrainingPreference] = useState<
    'Offline — Safdarjung Enclave, New Delhi' | 'Online Coaching' | 'Hybrid'
  >('Offline — Safdarjung Enclave, New Delhi');
  const [message, setMessage] = useState(prefilledNote ?? '');

  // Real Backend Slot Booking State
  const [availabilityDays, setAvailabilityDays] = useState<AvailabilityDaySummary[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [loadingSlots, setLoadingSlots] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SubmissionSuccess | null>(null);

  const fetchAvailability = useCallback(async () => {
    setLoadingSlots(true);
    try {
      const res = await fetch('/api/availability');
      if (res.ok) {
        const data = (await res.json()) as { days: AvailabilityDaySummary[] };
        setAvailabilityDays(data.days ?? []);
        if (data.days?.length) {
          setSelectedDate((prev) =>
            prev && data.days.some((d) => d.date === prev) ? prev : data.days[0].date
          );
        }
      }
    } catch {
      // Ignore transient network failure
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    void fetchAvailability();
  }, [fetchAvailability]);

  useEffect(() => {
    if (prefilledService) {
      setPreferredService(prefilledService);
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledNote !== undefined) {
      setMessage(prefilledNote);
    }
  }, [prefilledNote]);

  const currentDayObj = availabilityDays.find((d) => d.date === selectedDate);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          age: Number(age),
          contact,
          email,
          fitnessGoal,
          preferredService,
          trainingPreference,
          preferredDate: selectedSlot ? selectedDate : undefined,
          preferredSlot: selectedSlot || undefined,
          diagnosticSnapshot: prefilledNote || undefined,
          message,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        referenceId?: string;
        submittedAt?: string;
        summary?: {
          fullName: string;
          preferredService: string;
          trainingPreference: string;
          preferredDate?: string;
          preferredSlot?: string;
        };
      };

      if (!response.ok || !data.referenceId) {
        setErrorMsg(
          data.error ?? 'Please double-check all required fields and try submitting again.'
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt ?? new Date().toISOString(),
        fullName: data.summary?.fullName ?? fullName,
        preferredService: data.summary?.preferredService ?? preferredService,
        trainingPreference: data.summary?.trainingPreference ?? trainingPreference,
        preferredDate: data.summary?.preferredDate,
        preferredSlot: data.summary?.preferredSlot,
      });

      setFullName('');
      setAge('');
      setContact('');
      setEmail('');
      setSelectedSlot('');
      setMessage('');
      void fetchAvailability();
    } catch {
      setErrorMsg('Network error submitting your enquiry. Please try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#111312]">
      <section className="hairline-crosshair-light border-b border-black/10 bg-[#F6F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
            06. Contact &amp; Assessment Booking
          </p>
          <h1 className="font-editorial mt-3 max-w-4xl text-5xl leading-[1.0] font-semibold tracking-tight text-[#111312] sm:text-6xl lg:text-7xl">
            Start Your <span className="text-[#525C4F]">Fitness Journey.</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#525C4F] sm:text-lg">
            Reserve a live assessment time slot or request a personalised coaching plan—available in
            person at Safdarjung Enclave, New Delhi or worldwide via online coaching.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="border border-black/15 bg-[#F6F7F4] p-6 sm:p-10">
              <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#111312] sm:text-4xl">
                Coaching Enquiry &amp; Slot Reservation
              </h2>
              <p className="mt-2 text-sm text-[#525C4F]">
                Share your goals and pick an optional assessment time slot. Open to ages{' '}
                {COACH_PROFILE.eligibilityAge}.
              </p>

              {successData ? (
                <div className="mt-8 border border-black bg-[#F3F8E3] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#2D4A22]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-[#2D4A22] uppercase">
                        Enquiry Recorded · Ref {successData.referenceId}
                      </p>
                      <h3 className="font-editorial mt-1 text-3xl font-medium text-[#111312]">
                        Thank You, {successData.fullName}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2A2F28]">
                        Your request for{' '}
                        <strong className="text-[#111312]">{successData.preferredService}</strong> (
                        {successData.trainingPreference}) has been logged in our system.
                        {successData.preferredDate && successData.preferredSlot && (
                          <>
                            {' '}
                            Your requested assessment slot on{' '}
                            <strong className="font-mono text-[#111312]">
                              {successData.preferredDate} · {successData.preferredSlot}
                            </strong>{' '}
                            has been reserved.
                          </>
                        )}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setSuccessData(null)}
                          className="border border-black/25 bg-white px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
                        >
                          Submit Another Enquiry
                        </button>
                        <button
                          type="button"
                          onClick={() => openStudioManager('enquiries')}
                          className="border border-black/20 bg-[#111312] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#C8F31D] uppercase"
                        >
                          View in Coach Portal
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-red-400 bg-red-50 p-4 text-sm text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="fullName"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-[#111312]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="age"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                      >
                        Age (10+) *
                      </label>
                      <input
                        id="age"
                        name="age"
                        type="number"
                        min={10}
                        max={99}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="e.g. 26"
                        className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] tabular-nums placeholder:text-[#8C9688] focus:border-[#111312]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact"
                        name="contact"
                        type="tel"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 ..."
                        className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-[#111312]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-[#111312]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fitnessGoal"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                      >
                        Primary Fitness Goal *
                      </label>
                      <select
                        id="fitnessGoal"
                        name="fitnessGoal"
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value)}
                        className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] focus:border-[#111312]"
                      >
                        {FITNESS_GOALS_OPTIONS.map((goal) => (
                          <option key={goal} value={goal}>
                            {goal}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredService"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                      >
                        Preferred Coaching Service *
                      </label>
                      <select
                        id="preferredService"
                        name="preferredService"
                        value={preferredService}
                        onChange={(e) => setPreferredService(e.target.value)}
                        className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] focus:border-[#111312]"
                      >
                        {COACHING_SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                      Training Preference *
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          'Offline — Safdarjung Enclave, New Delhi',
                          'Online Coaching',
                          'Hybrid',
                        ] as const
                      ).map((pref) => {
                        const active = trainingPreference === pref;
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => setTrainingPreference(pref)}
                            className={`border px-3 py-3 text-left text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#111312] bg-[#111312] text-[#C8F31D]'
                                : 'border-black/15 bg-white text-[#525C4F] hover:border-black/45 hover:text-[#111312]'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* LIVE BACKEND CONSULTATION SLOT SCHEDULER */}
                  <div className="border border-black/15 bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#2D4A22] uppercase">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Assessment Slot (Optional)
                      </span>
                      {selectedSlot && (
                        <button
                          type="button"
                          onClick={() => setSelectedSlot('')}
                          className="font-mono text-[10px] text-[#525C4F] underline hover:text-[#111312]"
                        >
                          Clear Slot
                        </button>
                      )}
                    </div>

                    {loadingSlots ? (
                      <p className="mt-3 font-mono text-xs text-[#525C4F]">
                        Checking live availability...
                      </p>
                    ) : (
                      <>
                        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                          {availabilityDays.map((day) => {
                            const active = selectedDate === day.date;
                            return (
                              <button
                                key={day.date}
                                type="button"
                                onClick={() => {
                                  setSelectedDate(day.date);
                                  setSelectedSlot('');
                                }}
                                className={`shrink-0 border px-3 py-2 text-left transition-colors ${
                                  active
                                    ? 'border-[#111312] bg-[#111312] text-white'
                                    : 'border-black/15 bg-[#F6F7F4] text-[#111312] hover:border-black'
                                }`}
                              >
                                <span className="block text-xs font-bold">{day.label}</span>
                                <span
                                  className={`font-mono text-[10px] tabular-nums ${
                                    active ? 'text-[#C8F31D]' : 'text-[#525C4F]'
                                  }`}
                                >
                                  {day.openCount} open
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {currentDayObj && (
                          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {currentDayObj.slots.map((slot) => {
                              const active = selectedSlot === slot.time;
                              return (
                                <button
                                  key={slot.time}
                                  type="button"
                                  disabled={slot.booked}
                                  onClick={() =>
                                    setSelectedSlot((prev) =>
                                      prev === slot.time ? '' : slot.time
                                    )
                                  }
                                  className={`flex items-center justify-between border px-3 py-2 font-mono text-xs tabular-nums transition-colors ${
                                    slot.booked
                                      ? 'cursor-not-allowed border-black/10 bg-neutral-100 text-neutral-400 line-through'
                                      : active
                                        ? 'border-[#111312] bg-[#C8F31D] font-bold text-[#111312]'
                                        : 'border-black/15 bg-white text-[#111312] hover:border-black'
                                  }`}
                                >
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock className="h-3 w-3" aria-hidden="true" />
                                    {slot.time}
                                  </span>
                                  {slot.booked && (
                                    <span className="text-[9px] uppercase">Booked</span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                    >
                      Additional Message / Configured Split
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share any training background, injuries, preferred schedule, or upcoming trek/competition dates..."
                      className="mt-2 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-[#111312]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#C8F31D] px-6 py-4 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitting ? 'Submitting Enquiry...' : 'Submit Coaching Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border border-black/15 bg-[#F6F7F4] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                    Training Base &amp; Direct Channels
                  </p>
                  <h2 className="font-editorial mt-2 text-3xl font-medium text-[#111312]">
                    New Delhi Studio &amp; Reach
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openStudioManager('channels')}
                  title="Update WhatsApp, Email & Social Links"
                  className="inline-flex items-center gap-1 border border-black/15 bg-white px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
                >
                  <Settings2 className="h-3 w-3" aria-hidden="true" />
                  Edit Channels
                </button>
              </div>

              <dl className="mt-6 space-y-5 border-t border-black/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#111312]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                      Location
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#111312]">
                      {CONTACT_CONFIG.addressFull}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#111312]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                      Contact / WhatsApp
                    </dt>
                    <dd className="mt-0.5 text-[#2A2F28]">
                      {activePhone ? (
                        <a
                          href={`tel:${activePhone.replace(/[^\d+]/g, '')}`}
                          className="font-semibold text-[#111312] tabular-nums underline hover:text-[#2D4A22]"
                        >
                          {activePhone}
                        </a>
                      ) : (
                        <span className="text-[#525C4F]">
                          Space ready for WhatsApp / phone number · Add via Coach Studio
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#111312]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                      Email
                    </dt>
                    <dd className="mt-0.5 text-[#2A2F28]">
                      {activeEmail ? (
                        <a
                          href={`mailto:${activeEmail}`}
                          className="font-semibold text-[#111312] underline hover:text-[#2D4A22]"
                        >
                          {activeEmail}
                        </a>
                      ) : (
                        <span className="text-[#525C4F]">
                          Space ready for official email · Add via Coach Studio
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#C8F31D] px-4 py-3 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              )}

              <div className="mt-6 border-t border-black/10 pt-5">
                <p className="font-mono text-[11px] tracking-wider text-[#525C4F] uppercase">
                  Social Channels
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 border border-black/15 bg-white px-3 py-2 text-xs text-[#525C4F]">
                    <Instagram className="h-3.5 w-3.5 text-[#111312]" aria-hidden="true" />
                    {activeInstagram ? (
                      <a
                        href={activeInstagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#111312] hover:underline"
                      >
                        {activeInstagram.includes('instagram.com/')
                          ? `@${activeInstagram.replace(/\/+$/, '').split('/').pop()}`
                          : 'Instagram'}
                      </a>
                    ) : (
                      'Instagram (Space ready)'
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-black/15 bg-white px-3 py-2 text-xs text-[#525C4F]">
                    <Facebook className="h-3.5 w-3.5 text-[#111312]" aria-hidden="true" />
                    {activeFacebook ? (
                      <a
                        href={activeFacebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#111312] hover:underline"
                      >
                        Facebook
                      </a>
                    ) : (
                      'Facebook (Space ready)'
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-black/15 bg-white px-3 py-2 text-xs text-[#525C4F]">
                    <Youtube className="h-3.5 w-3.5 text-[#111312]" aria-hidden="true" />
                    {activeYoutube ? (
                      <a
                        href={activeYoutube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#111312] hover:underline"
                      >
                        YouTube
                      </a>
                    ) : (
                      'YouTube (Optional)'
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono mb-3 text-xs font-semibold tracking-[0.16em] text-[#525C4F] uppercase">
                Location Map · Safdarjung Enclave
              </h3>
              <LocationMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
