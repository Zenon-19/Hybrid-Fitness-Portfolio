import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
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
    <div className="bg-[#F7F6F2] pt-16 text-[#090A0A]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            Contact · Coaching &amp; Enquiries
          </p>
          <h1 className="font-display-athletic mt-3 max-w-4xl text-6xl leading-[0.9] text-[#090A0A] uppercase sm:text-7xl lg:text-8xl">
            Let&apos;s Go Further.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4B4E4B] sm:text-lg">
            Reach out for endurance coaching assessments, personal training, or high-altitude trek
            preparation—in person at Safdarjung Enclave, New Delhi or worldwide online.
          </p>
        </div>
      </section>

      <section className="bg-[#EDEBE5] py-16 text-[#090A0A] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="border border-black/15 bg-white p-6 sm:p-10">
              <h2 className="font-display-athletic text-4xl leading-none text-[#090A0A] uppercase sm:text-5xl">
                Direct Enquiry &amp; Slot Reservation
              </h2>
              <p className="mt-3 text-sm text-[#4B4E4B]">
                Share your goals and optionally reserve an assessment time slot. Coaching open to
                ages {COACH_PROFILE.eligibilityAge}.
              </p>

              {successData ? (
                <div className="mt-8 border border-[#090A0A] bg-[#F7F6F2] p-6 text-[#090A0A] sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#090A0A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold tracking-[0.16em] text-[#4B4E4B] uppercase">
                        Enquiry Recorded · Ref {successData.referenceId}
                      </p>
                      <h3 className="font-display-athletic mt-2 text-3xl text-[#090A0A] uppercase">
                        Thank You, {successData.fullName}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#171919]">
                        Your request for{' '}
                        <strong className="text-[#090A0A]">{successData.preferredService}</strong> (
                        {successData.trainingPreference}) has been recorded.
                        {successData.preferredDate && successData.preferredSlot && (
                          <>
                            {' '}
                            Your requested slot on{' '}
                            <strong className="text-[#090A0A] tabular-nums">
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
                          className="bg-[#090A0A] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919]"
                        >
                          Submit Another Enquiry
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
                        className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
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
                        className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] placeholder:text-[#777B78] focus:border-[#090A0A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="age"
                        className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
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
                        className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] tabular-nums placeholder:text-[#777B78] focus:border-[#090A0A] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact"
                        className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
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
                        className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] placeholder:text-[#777B78] focus:border-[#090A0A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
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
                        className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] placeholder:text-[#777B78] focus:border-[#090A0A] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fitnessGoal"
                        className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
                      >
                        Primary Focus *
                      </label>
                      <select
                        id="fitnessGoal"
                        name="fitnessGoal"
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value)}
                        className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] focus:border-[#090A0A] focus:bg-white"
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
                        className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
                      >
                        Coaching Track *
                      </label>
                      <select
                        id="preferredService"
                        name="preferredService"
                        value={preferredService}
                        onChange={(e) => setPreferredService(e.target.value)}
                        className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] focus:border-[#090A0A] focus:bg-white"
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
                    <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      Format Preference *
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
                                ? 'border-[#090A0A] bg-[#090A0A] text-[#C5F36A]'
                                : 'border-black/20 bg-[#F7F6F2] text-[#4B4E4B] hover:border-black hover:text-[#090A0A]'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border border-black/15 bg-[#F7F6F2] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#090A0A] uppercase">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Assessment Slot (Optional)
                      </span>
                      {selectedSlot && (
                        <button
                          type="button"
                          onClick={() => setSelectedSlot('')}
                          className="text-[11px] font-semibold text-[#4B4E4B] underline hover:text-[#090A0A]"
                        >
                          Clear Slot
                        </button>
                      )}
                    </div>

                    {loadingSlots ? (
                      <p className="mt-3 text-xs text-[#4B4E4B]">Checking live availability...</p>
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
                                    ? 'border-[#090A0A] bg-[#090A0A] text-white'
                                    : 'border-black/15 bg-white text-[#090A0A] hover:border-black'
                                }`}
                              >
                                <span className="block text-xs font-bold">{day.label}</span>
                                <span
                                  className={`text-[10px] tabular-nums ${
                                    active ? 'text-[#C5F36A]' : 'text-[#4B4E4B]'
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
                                  className={`flex items-center justify-between border px-3 py-2 text-xs tabular-nums transition-colors ${
                                    slot.booked
                                      ? 'cursor-not-allowed border-black/10 bg-neutral-200 text-neutral-500 line-through'
                                      : active
                                        ? 'border-[#090A0A] bg-[#C5F36A] font-bold text-[#090A0A]'
                                        : 'border-black/15 bg-white text-[#090A0A] hover:border-black'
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
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase"
                    >
                      Additional Context / Brief
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share training history, upcoming races/treks, or preferred schedule..."
                      className="mt-2 w-full border border-black/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#090A0A] placeholder:text-[#777B78] focus:border-[#090A0A] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#090A0A] px-6 py-4 text-xs font-bold tracking-[0.16em] text-[#C5F36A] uppercase transition-colors hover:bg-[#171919] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitting ? 'Submitting Enquiry...' : 'Submit Direct Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border border-black/15 bg-white p-6 text-[#090A0A] sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                Base &amp; Direct Reach
              </p>
              <h2 className="font-display-athletic mt-2 text-3xl text-[#090A0A] uppercase">
                New Delhi Studio
              </h2>

              <dl className="mt-6 space-y-5 border-t border-black/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#090A0A]" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      Location
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#090A0A]">
                      {CONTACT_CONFIG.addressFull}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#090A0A]" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      Contact / WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${CONTACT_CONFIG.phoneDisplay.replace(/[^\d+]/g, '')}`}
                        className="font-semibold text-[#090A0A] tabular-nums underline hover:text-[#4B4E4B]"
                      >
                        {CONTACT_CONFIG.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#090A0A]" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="break-all font-semibold text-[#090A0A] underline hover:text-[#4B4E4B]"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={CONTACT_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#C5F36A] px-4 py-3 text-xs font-bold tracking-[0.14em] text-[#090A0A] uppercase transition-colors hover:bg-[#b8e65c]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Message on WhatsApp
              </a>

              <div className="mt-6 border-t border-black/10 pt-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B4E4B] uppercase">
                  Athlete Socials
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={CONTACT_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-black/15 bg-[#F7F6F2] px-3.5 py-2 text-xs font-semibold text-[#090A0A] transition-colors hover:border-black"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#090A0A]" aria-hidden="true" />
                    @try_to_stay_fit
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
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
