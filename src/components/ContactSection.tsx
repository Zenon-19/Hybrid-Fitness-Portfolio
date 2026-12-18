import { AlertCircle, ArrowUpRight, CheckCircle2, Instagram, Mail, MapPin, Send } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { ATHLETE_PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
          elapsedMs: Date.now() - mountedAtRef.current,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !payload.success) {
        setErrorMsg(payload.error || 'Please check your entries and try again.');
        return;
      }

      setSubmittedRef(payload.referenceId ?? 'SENT');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      mountedAtRef.current = Date.now();
    } catch {
      setErrorMsg('Network issue while sending message. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="border-t border-black/10 bg-white py-20 text-[#0F100F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 5 Columns: Invitation & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
              08. Connect
            </p>
            <h2
              id="contact-heading"
              className="font-display-athletic mt-3 text-5xl leading-[0.94] text-[#0F100F] uppercase sm:text-6xl"
            >
              Get In Touch.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#555853]">
              Open to connecting with fellow runners, hybrid athletes, endurance events, and
              community training conversations.
            </p>

            <div className="mt-9 divide-y divide-black/12 border-t border-b border-black/12 text-sm">
              <div className="flex items-start gap-3.5 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F100F]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#555853] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${ATHLETE_PROFILE.email}`}
                    className="mt-1 inline-block font-semibold text-[#0F100F] underline-offset-4 hover:underline"
                  >
                    {ATHLETE_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#0F100F]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#555853] uppercase">
                    Instagram
                  </p>
                  <a
                    href={ATHLETE_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-semibold text-[#0F100F] underline-offset-4 hover:underline"
                  >
                    {ATHLETE_PROFILE.instagramHandle}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F100F]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#555853] uppercase">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-[#1D1F1D]">{ATHLETE_PROFILE.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-black/15 bg-[#F7F6F2] p-7 sm:p-10">
              {submittedRef ? (
                <div role="status" className="space-y-4 py-6">
                  <div className="flex items-center gap-2.5 text-[#4F6328]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    <span className="text-xs font-bold tracking-[0.16em] uppercase">
                      Message Received · Ref {submittedRef}
                    </span>
                  </div>
                  <h3 className="font-display-athletic text-4xl text-[#0F100F] uppercase">
                    Thank You For Reaching Out.
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-[#555853]">
                    Your note has been logged safely. You can expect a direct response at your email
                    address.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-4 border border-black/25 bg-white px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#0F100F] uppercase hover:bg-[#0F100F] hover:text-[#C5F36A]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                  {/* Honeypot field hidden visually and from screen readers */}
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-red-700/30 bg-red-50 px-4 py-3 text-xs font-medium text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-bold tracking-[0.14em] text-[#0F100F] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 w-full border border-black/20 bg-white px-4 py-3 text-sm text-[#0F100F] placeholder:text-[#555853]/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-bold tracking-[0.14em] text-[#0F100F] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full border border-black/20 bg-white px-4 py-3 text-sm text-[#0F100F] placeholder:text-[#555853]/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[11px] font-bold tracking-[0.14em] text-[#0F100F] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      minLength={2}
                      maxLength={140}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Event conversation, training discussion, or hello"
                      className="mt-2 w-full border border-black/20 bg-white px-4 py-3 text-sm text-[#0F100F] placeholder:text-[#555853]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-bold tracking-[0.14em] text-[#0F100F] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={2000}
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="mt-2 w-full border border-black/20 bg-white px-4 py-3 text-sm text-[#0F100F] placeholder:text-[#555853]/60"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#0F100F] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#C5F36A] uppercase transition-colors hover:bg-[#1D1F1D] disabled:opacity-60"
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
