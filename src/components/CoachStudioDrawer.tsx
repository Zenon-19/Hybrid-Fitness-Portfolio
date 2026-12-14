import {
  AlertCircle,
  BadgeCheck,
  CheckCircle2,
  ImagePlus,
  Inbox,
  Link2,
  MessageSquareQuote,
  RefreshCw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useStudio, type StudioManagerTab, type UploadSlotTarget } from '../context/StudioContext';
import { COACHING_SERVICES } from '../data/coachData';
import type { EnquiryRecord, EnquiryStatus } from '../types/studio';

const SLOT_OPTIONS: { id: UploadSlotTarget; label: string; hint: string }[] = [
  {
    id: 'portrait',
    label: 'Professional Portrait / Profile',
    hint: 'Displayed in the Hero spotlight & Coach About dossier.',
  },
  {
    id: 'martial_arts',
    label: 'Martial Arts & Competition Photos',
    hint: 'Taekwondo sparring, tournament podiums & kicking form.',
  },
  {
    id: 'gym_coaching',
    label: 'Gym & Client Coaching Photos',
    hint: 'Strength training, 1-on-1 coaching floor & conditioning sessions.',
  },
  {
    id: 'everest',
    label: 'Everest Base Camp Photos',
    hint: '5,364m EBC trail & Kala Patthar expedition photography.',
  },
  {
    id: 'brandLogo',
    label: 'Brand Logo Mark',
    hint: 'Replaces the default geometric crest across Header & Footer.',
  },
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: 'bg-[#C8F31D] text-[#111312]',
  contacted: 'bg-[#111312] text-white',
  scheduled: 'bg-[#2D4A22] text-white',
  completed: 'bg-[#E5E8E2] text-[#111312]',
  archived: 'bg-neutral-200 text-neutral-600',
};

export default function CoachStudioDrawer() {
  const {
    studio,
    managerOpen,
    managerTab,
    selectedUploadSlot,
    closeStudioManager,
    setManagerTab,
    setSelectedUploadSlot,
    saveChannels,
    uploadMedia,
    deleteMedia,
    addTestimonial,
    deleteTestimonial,
  } = useStudio();

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Media upload state
  const [caption, setCaption] = useState('');
  const [tag, setTag] = useState('');
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Channel form state
  const [email, setEmail] = useState(studio.channels.email ?? '');
  const [whatsappNumber, setWhatsappNumber] = useState(studio.channels.whatsappNumber ?? '');
  const [instagram, setInstagram] = useState(studio.channels.instagram ?? '');
  const [facebook, setFacebook] = useState(studio.channels.facebook ?? '');
  const [youtube, setYoutube] = useState(studio.channels.youtube ?? '');
  const [savingChannels, setSavingChannels] = useState(false);

  // Testimonial form state
  const [clientName, setClientName] = useState('');
  const [clientRole, setClientRole] = useState('');
  const [program, setProgram] = useState(COACHING_SERVICES[0].title);
  const [timeframe, setTimeframe] = useState('');
  const [outcome, setOutcome] = useState('');
  const [rating, setRating] = useState(5);
  const [verifiedBadge, setVerifiedBadge] = useState('Verified In-Person Client');
  const [quote, setQuote] = useState('');
  const [savingTestimonial, setSavingTestimonial] = useState(false);

  useEffect(() => {
    setEmail(studio.channels.email ?? '');
    setWhatsappNumber(studio.channels.whatsappNumber ?? '');
    setInstagram(studio.channels.instagram ?? '');
    setFacebook(studio.channels.facebook ?? '');
    setYoutube(studio.channels.youtube ?? '');
  }, [studio.channels]);

  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/enquiries');
      if (res.ok) {
        const data = (await res.json()) as { enquiries: EnquiryRecord[] };
        setEnquiries(data.enquiries ?? []);
      }
    } finally {
      setLoadingEnquiries(false);
    }
  };

  useEffect(() => {
    if (managerOpen && managerTab === 'enquiries') {
      void fetchEnquiries();
    }
  }, [managerOpen, managerTab]);

  useEffect(() => {
    setFeedback(null);
  }, [managerTab]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);

    if (file.size > 4.5 * 1024 * 1024) {
      setFeedback({ type: 'err', text: 'Please select an image smaller than 4.5 MB.' });
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const result = await uploadMedia({
        slot: selectedUploadSlot,
        dataUrl,
        fileName: file.name,
        caption: caption.trim() || file.name.replace(/\.[^.]+$/, ''),
        tag: tag.trim() || selectedUploadSlot.replace('_', ' '),
      });
      setUploading(false);
      if (result.ok) {
        setCaption('');
        setTag('');
        setFeedback({ type: 'ok', text: 'Photo saved to backend studio library.' });
      } else {
        setFeedback({ type: 'err', text: result.error ?? 'Upload failed.' });
      }
    };
    reader.onerror = () => {
      setUploading(false);
      setFeedback({ type: 'err', text: 'Could not read image file.' });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveChannels = async (e: FormEvent) => {
    e.preventDefault();
    setSavingChannels(true);
    setFeedback(null);
    const result = await saveChannels({
      email: email.trim() || null,
      phoneDisplay: whatsappNumber.trim() || null,
      whatsappNumber: whatsappNumber.trim() || null,
      instagram: instagram.trim() || null,
      facebook: facebook.trim() || null,
      youtube: youtube.trim() || null,
    });
    setSavingChannels(false);
    if (result.ok) {
      setFeedback({ type: 'ok', text: 'Direct contact & social channels updated across website.' });
    } else {
      setFeedback({ type: 'err', text: result.error ?? 'Failed to save channels.' });
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    setSavingTestimonial(true);
    setFeedback(null);
    const result = await addTestimonial({
      clientName,
      clientRole,
      program,
      timeframe,
      outcome,
      rating,
      verifiedBadge,
      quote,
    });
    setSavingTestimonial(false);
    if (result.ok) {
      setClientName('');
      setClientRole('');
      setTimeframe('');
      setOutcome('');
      setRating(5);
      setQuote('');
      setFeedback({ type: 'ok', text: 'Student testimonial published live to carousel.' });
    } else {
      setFeedback({ type: 'err', text: result.error ?? 'Could not save testimonial.' });
    }
  };

  const handleStatusChange = async (referenceId: string, status: EnquiryStatus) => {
    const res = await fetch(`/api/enquiries/${encodeURIComponent(referenceId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { enquiry: EnquiryRecord };
      setEnquiries((prev) =>
        prev.map((item) => (item.referenceId === referenceId ? data.enquiry : item))
      );
    }
  };

  const handleDeleteEnquiry = async (referenceId: string) => {
    const res = await fetch(`/api/enquiries/${encodeURIComponent(referenceId)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.referenceId !== referenceId));
    }
  };

  const TABS: { id: StudioManagerTab; label: string; icon: typeof Inbox }[] = [
    { id: 'media', label: 'Photo & Logo Slots', icon: ImagePlus },
    { id: 'channels', label: 'WhatsApp & Socials', icon: Link2 },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
  ];

  return (
    <AnimatePresence>
      {managerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeStudioManager}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Coach Studio Content & Enquiry Manager"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-black/15 bg-white text-[#111312] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 bg-[#F6F7F4] px-6 py-4">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
                  Backend CMS &amp; Booking Portal
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#111312]">
                  Coach Studio Manager
                </h2>
              </div>
              <button
                type="button"
                onClick={closeStudioManager}
                aria-label="Close Studio Manager"
                className="inline-flex h-10 w-10 items-center justify-center border border-black/15 bg-white text-[#111312] transition-colors hover:border-black hover:bg-[#C8F31D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tab Navigation */}
            <div className="flex overflow-x-auto border-b border-black/10 bg-white px-4 pt-3">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = managerTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setManagerTab(t.id)}
                    className={`relative flex shrink-0 items-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${
                      active ? 'text-[#111312]' : 'text-[#525C4F] hover:text-[#111312]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.label}</span>
                    {active && (
                      <motion.span
                        layoutId="studio-drawer-tab"
                        className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#111312]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {feedback && (
                <div
                  role="status"
                  className={`mb-5 flex items-center gap-2.5 border px-4 py-3 text-xs font-medium ${
                    feedback.type === 'ok'
                      ? 'border-[#2D4A22] bg-[#F3F8E3] text-[#111312]'
                      : 'border-red-400 bg-red-50 text-red-900'
                  }`}
                >
                  {feedback.type === 'ok' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D4A22]" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* TAB 1: MEDIA & LOGO SLOTS */}
              {managerTab === 'media' && (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                      01. Select Target Media Slot
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SLOT_OPTIONS.map((opt) => {
                        const active = selectedUploadSlot === opt.id;
                        const count =
                          opt.id === 'brandLogo'
                            ? studio.brandLogoUrl
                              ? 1
                              : 0
                            : studio.mediaItems.filter((m) => m.slot === opt.id).length;

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedUploadSlot(opt.id)}
                            className={`border p-3 text-left transition-colors ${
                              active
                                ? 'border-[#111312] bg-[#111312] text-white'
                                : 'border-black/15 bg-[#F6F7F4] text-[#111312] hover:border-black'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold">{opt.label}</span>
                              <span
                                className={`font-mono px-1.5 py-0.5 text-[10px] tabular-nums ${
                                  active
                                    ? 'bg-[#C8F31D] text-[#111312]'
                                    : 'bg-white text-[#525C4F]'
                                }`}
                              >
                                {count} uploaded
                              </span>
                            </div>
                            <p
                              className={`mt-1 text-[11px] ${
                                active ? 'text-white/75' : 'text-[#525C4F]'
                              }`}
                            >
                              {opt.hint}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Upload Box */}
                  <div className="border border-black/15 bg-[#F6F7F4] p-5">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2D4A22] uppercase">
                      02. Upload Photograph or Logo File
                    </p>
                    {selectedUploadSlot !== 'brandLogo' && (
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={caption}
                          onChange={(e) => setCaption(e.target.value)}
                          placeholder="Short caption (e.g. Sparring Round · New Delhi)"
                          className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                        />
                        <input
                          type="text"
                          value={tag}
                          onChange={(e) => setTag(e.target.value)}
                          placeholder="Year or Tag (e.g. EBC 5,364m)"
                          className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                        />
                      </div>
                    )}

                    <label className="mt-4 flex cursor-pointer flex-col items-center justify-center border border-dashed border-black/30 bg-white px-4 py-6 text-center transition-colors hover:border-black hover:bg-[#F3F8E3]">
                      <Upload className="h-5 w-5 text-[#111312]" aria-hidden="true" />
                      <span className="mt-2 text-xs font-bold tracking-wider text-[#111312] uppercase">
                        {uploading
                          ? 'Saving to Server...'
                          : `Choose Image for ${
                              SLOT_OPTIONS.find((s) => s.id === selectedUploadSlot)?.label
                            }`}
                      </span>
                      <span className="mt-1 text-[11px] text-[#525C4F]">
                        JPG, PNG, WebP, or SVG · Max 4.5 MB
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/svg+xml"
                        onChange={handleFileChange}
                        disabled={uploading}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {/* Current Uploaded Media List */}
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                      Active Studio Library
                    </p>

                    {studio.brandLogoUrl && (
                      <div className="mt-3 flex items-center justify-between border border-black/15 bg-white p-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={studio.brandLogoUrl}
                            alt="Uploaded brand logo"
                            className="h-10 w-10 border border-black/10 object-contain p-1"
                          />
                          <div>
                            <p className="text-xs font-bold text-[#111312]">Custom Brand Logo</p>
                            <p className="font-mono text-[10px] text-[#525C4F]">
                              Active in Navbar &amp; Footer
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void deleteMedia('brandLogo')}
                          className="inline-flex items-center gap-1 border border-black/15 px-2.5 py-1.5 text-[11px] font-semibold text-red-700 hover:border-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    )}

                    {studio.mediaItems.length === 0 ? (
                      <p className="mt-3 border border-dashed border-black/15 bg-[#F6F7F4] p-5 text-center text-xs text-[#525C4F]">
                        No custom photographs uploaded yet. Use the selector above to populate Portrait,
                        Martial Arts, Gym Coaching, or Everest Base Camp slots.
                      </p>
                    ) : (
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {studio.mediaItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-col justify-between border border-black/15 bg-white p-3"
                          >
                            <img
                              src={item.url}
                              alt={item.caption}
                              className="aspect-[16/10] w-full border border-black/10 object-cover"
                            />
                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#111312]">
                                  {item.caption}
                                </p>
                                <p className="font-mono text-[10px] text-[#525C4F] uppercase">
                                  {item.slot.replace('_', ' ')} · {item.tag}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => void deleteMedia(item.id)}
                                aria-label={`Delete ${item.caption}`}
                                className="shrink-0 border border-black/15 p-1.5 text-red-700 hover:border-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: WHATSAPP, EMAIL & SOCIALS */}
              {managerTab === 'channels' && (
                <form onSubmit={handleSaveChannels} className="space-y-4">
                  <p className="text-xs leading-relaxed text-[#525C4F]">
                    Save verified contact details and social profile URLs to publish direct action
                    buttons across the Contact page, Footer, and WhatsApp links.
                  </p>

                  <div>
                    <label
                      htmlFor="studio-whatsapp"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                    >
                      WhatsApp / Direct Contact Number
                    </label>
                    <input
                      id="studio-whatsapp"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studio-email"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                    >
                      Official Email Address
                    </label>
                    <input
                      id="studio-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="coach@domain.com"
                      className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studio-instagram"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                    >
                      Instagram Profile URL
                    </label>
                    <input
                      id="studio-instagram"
                      type="url"
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      placeholder="https://instagram.com/..."
                      className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studio-facebook"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                    >
                      Facebook Page URL
                    </label>
                    <input
                      id="studio-facebook"
                      type="url"
                      value={facebook}
                      onChange={(e) => setFacebook(e.target.value)}
                      placeholder="https://facebook.com/..."
                      className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studio-youtube"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase"
                    >
                      YouTube Channel URL (Optional)
                    </label>
                    <input
                      id="studio-youtube"
                      type="url"
                      value={youtube}
                      onChange={(e) => setYoutube(e.target.value)}
                      placeholder="https://youtube.com/@..."
                      className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111312] placeholder:text-[#8C9688] focus:border-black focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingChannels}
                    className="w-full bg-[#C8F31D] px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#111312] uppercase transition-colors hover:bg-[#b8e312] disabled:opacity-60"
                  >
                    {savingChannels ? 'Saving Configuration...' : 'Publish Contact & Social Links'}
                  </button>
                </form>
              )}

              {/* TAB 3: TESTIMONIALS */}
              {managerTab === 'testimonials' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddTestimonial}
                    className="space-y-3.5 border border-black/15 bg-[#F6F7F4] p-5"
                  >
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2D4A22] uppercase">
                      Publish Real Client Testimonial
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Client Name *"
                        className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                      />
                      <input
                        type="text"
                        value={clientRole}
                        onChange={(e) => setClientRole(e.target.value)}
                        placeholder="Role & City (e.g. Architect · New Delhi)"
                        className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <select
                        value={program}
                        onChange={(e) => setProgram(e.target.value)}
                        aria-label="Coaching Program"
                        className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                      >
                        {COACHING_SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <select
                        value={verifiedBadge}
                        onChange={(e) => setVerifiedBadge(e.target.value)}
                        aria-label="Verified Review Badge"
                        className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                      >
                        <option value="Verified In-Person Client">Verified In-Person Client</option>
                        <option value="Verified Online Client">Verified Online Client</option>
                        <option value="Verified Competitive Athlete">Verified Competitive Athlete</option>
                        <option value="Verified Trekking Client">Verified Trekking Client</option>
                        <option value="Verified Academy Parent">Verified Academy Parent</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        placeholder="Timeframe (e.g. 16 Weeks · New Delhi)"
                        className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                      />
                      <input
                        type="text"
                        value={outcome}
                        onChange={(e) => setOutcome(e.target.value)}
                        placeholder="Key Result (e.g. Completed EBC Trek)"
                        className="border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border border-black/10 bg-white px-3 py-2">
                      <span className="font-mono text-[11px] font-semibold text-[#525C4F] uppercase">
                        Star Rating
                      </span>
                      <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
                        {[1, 2, 3, 4, 5].map((starValue) => (
                          <button
                            key={starValue}
                            type="button"
                            onClick={() => setRating(starValue)}
                            aria-label={`${starValue} Star${starValue > 1 ? 's' : ''}`}
                            aria-pressed={rating >= starValue}
                            className="p-1 transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-4 w-4 ${
                                starValue <= rating
                                  ? 'fill-[#D97706] text-[#D97706]'
                                  : 'text-black/20'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="font-mono ml-2 text-xs font-bold text-[#111312] tabular-nums">
                          {rating}.0
                        </span>
                      </div>
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Authentic client feedback quote..."
                      className="w-full border border-black/15 bg-white px-3 py-2 text-xs text-[#111312] focus:border-black focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={savingTestimonial}
                      className="w-full bg-[#111312] px-4 py-3 text-xs font-bold tracking-[0.12em] text-[#C8F31D] uppercase transition-colors hover:bg-[#2A2E2B]"
                    >
                      {savingTestimonial ? 'Publishing...' : 'Add Verified Testimonial'}
                    </button>
                  </form>

                  <div className="space-y-3">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                      Published Testimonials ({studio.testimonials.length})
                    </p>
                    {studio.testimonials.length === 0 ? (
                      <p className="border border-dashed border-black/15 p-5 text-center text-xs text-[#525C4F]">
                        No client testimonials published yet. Add verified reviews above as clients
                        submit them.
                      </p>
                    ) : (
                      studio.testimonials.map((t) => {
                        const stars = Math.min(5, Math.max(1, Math.round(t.rating ?? 5)));
                        return (
                          <div key={t.id} className="border border-black/15 bg-white p-4">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="text-sm font-bold text-[#111312]">{t.clientName}</p>
                                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#2D4A22] uppercase">
                                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                    {t.verifiedBadge ?? 'Verified Client'}
                                  </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-2">
                                  <span className="inline-flex items-center gap-0.5" aria-label={`${stars} out of 5 stars`}>
                                    {[1, 2, 3, 4, 5].map((s) => (
                                      <Star
                                        key={s}
                                        className={`h-3 w-3 ${
                                          s <= stars ? 'fill-[#D97706] text-[#D97706]' : 'text-black/15'
                                        }`}
                                        aria-hidden="true"
                                      />
                                    ))}
                                  </span>
                                  <span className="font-mono text-[11px] text-[#2D4A22]">
                                    {t.program} {t.timeframe ? `· ${t.timeframe}` : ''}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => void deleteTestimonial(t.id)}
                                aria-label={`Delete testimonial from ${t.clientName}`}
                                className="border border-black/15 p-1.5 text-red-700 hover:border-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-[#2A2F28]">
                              &ldquo;{t.quote}&rdquo;
                            </p>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: ENQUIRIES INBOX */}
              {managerTab === 'enquiries' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525C4F] uppercase">
                      Recorded Enquiries ({enquiries.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => void fetchEnquiries()}
                      className="inline-flex items-center gap-1.5 border border-black/15 bg-[#F6F7F4] px-3 py-1.5 text-xs font-semibold text-[#111312] hover:border-black"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Refresh
                    </button>
                  </div>

                  {loadingEnquiries ? (
                    <p className="py-10 text-center font-mono text-xs text-[#525C4F]">
                      Loading booking records...
                    </p>
                  ) : enquiries.length === 0 ? (
                    <p className="border border-dashed border-black/15 bg-[#F6F7F4] p-8 text-center text-xs text-[#525C4F]">
                      No enquiries submitted yet. Submissions from the Coaching Enquiry Form appear here
                      with slot reservations.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.map((item) => (
                        <div key={item.referenceId} className="border border-black/15 bg-white p-4">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`font-mono px-2 py-0.5 text-[10px] font-bold uppercase ${
                                    STATUS_STYLES[item.status]
                                  }`}
                                >
                                  {item.status}
                                </span>
                                <span className="font-mono text-[11px] text-[#525C4F]">
                                  Ref {item.referenceId}
                                </span>
                              </div>
                              <h3 className="mt-1.5 text-base font-bold text-[#111312]">
                                {item.fullName} · Age {item.age}
                              </h3>
                              <p className="text-xs text-[#525C4F]">
                                {item.contact} {item.email ? `· ${item.email}` : ''}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                aria-label={`Update status for ${item.fullName}`}
                                value={item.status}
                                onChange={(e) =>
                                  void handleStatusChange(
                                    item.referenceId,
                                    e.target.value as EnquiryStatus
                                  )
                                }
                                className="border border-black/15 bg-[#F6F7F4] px-2.5 py-1.5 text-xs font-semibold text-[#111312]"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="scheduled">Scheduled</option>
                                <option value="completed">Completed</option>
                                <option value="archived">Archived</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => void handleDeleteEnquiry(item.referenceId)}
                                aria-label={`Delete enquiry ${item.referenceId}`}
                                className="border border-black/15 p-1.5 text-red-700 hover:border-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-black/10 pt-3 text-xs sm:grid-cols-2">
                            <div>
                              <span className="text-[#525C4F]">Service: </span>
                              <span className="font-semibold text-[#111312]">
                                {item.preferredService}
                              </span>
                            </div>
                            <div>
                              <span className="text-[#525C4F]">Goal: </span>
                              <span className="font-semibold text-[#111312]">
                                {item.fitnessGoal}
                              </span>
                            </div>
                            <div>
                              <span className="text-[#525C4F]">Format: </span>
                              <span className="font-semibold text-[#111312]">
                                {item.trainingPreference}
                              </span>
                            </div>
                            {item.preferredDate && item.preferredSlot && (
                              <div>
                                <span className="text-[#525C4F]">Reserved Slot: </span>
                                <span className="font-mono font-bold text-[#2D4A22]">
                                  {item.preferredDate} · {item.preferredSlot}
                                </span>
                              </div>
                            )}
                          </div>

                          {item.diagnosticSnapshot && (
                            <p className="mt-2 bg-[#F3F8E3] px-3 py-1.5 font-mono text-[11px] text-[#111312]">
                              {item.diagnosticSnapshot}
                            </p>
                          )}

                          {item.message && (
                            <p className="mt-2 text-xs leading-relaxed text-[#2A2F28]">
                              {item.message}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
