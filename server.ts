import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type {
  AvailabilityDaySummary,
  AvailabilitySlot,
  EnquiryRecord,
  EnquiryStatus,
  MediaSlotCategory,
  StudioChannels,
  StudioMediaItem,
  StudioState,
  StudentTestimonial,
} from './src/types/studio.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const STUDIO_FILE = path.join(DATA_DIR, 'studio.json');

const DEFAULT_SLOTS = [
  '07:00 IST',
  '08:30 IST',
  '10:00 IST',
  '17:00 IST',
  '18:30 IST',
  '20:00 IST',
];

const DEFAULT_STUDIO: StudioState = {
  channels: {
    email: 'Kanojiyasooraj07@gmail.com',
    phoneDisplay: '+91 9899716673',
    whatsappNumber: '+91 9899716673',
    instagram: 'https://www.instagram.com/try_to_stay_fit/',
    facebook: null,
    youtube: null,
  },
  brandLogoUrl: null,
  mediaItems: [
    {
      id: 'seed-portrait-1',
      slot: 'portrait',
      url: '/assets/photos/coach-portrait.jpg',
      caption: 'Suraj Kanojiya — Hybrid Fitness Coach, New Delhi',
      tag: 'Coach Profile',
      createdAt: '2026-12-10T00:00:00.000Z',
    },
    {
      id: 'seed-gym-1',
      slot: 'gym_coaching',
      url: '/assets/photos/coach-gym-conditioning.jpg',
      caption: 'Conditioning & Heavy Bag Studio Floor',
      tag: 'Strength & Combat Gym',
      createdAt: '2026-12-10T00:00:00.000Z',
    },
    {
      id: 'seed-gym-2',
      slot: 'gym_coaching',
      url: '/assets/photos/coach-gym-strength.jpg',
      caption: 'Barbell Strength & Physique Conditioning',
      tag: 'Gym Training',
      createdAt: '2026-12-10T00:00:00.000Z',
    },
  ],
  testimonials: [
    {
      id: 'seed-test-1',
      clientName: 'Raghavendra Nair',
      clientRole: 'Product Architect · Safdarjung Enclave',
      program: 'Personal Coaching',
      timeframe: '20 Weeks · New Delhi',
      outcome: '-8.5 kg fat loss & pain-free squat mechanics',
      quote:
        'Before training with Suraj, every fitness attempt ended in knee soreness or burnout from crash diets. He fixed my squat and hinge mechanics first, built practical strength habits around long workdays, and helped me drop 8.5 kg without giving up home food.',
      rating: 5,
      verifiedBadge: 'Verified In-Person Client',
      createdAt: '2026-11-18T09:30:00.000Z',
    },
    {
      id: 'seed-test-2',
      clientName: 'Ananya Deshmukh',
      clientRole: 'Architect & Himalayan Trekker · Pune',
      program: 'Trekking Preparation',
      timeframe: '14 Weeks · Online Prep',
      outcome: 'Completed Everest Base Camp (5,364m)',
      quote:
        'Training with a coach who has actually walked the Khumbu trail to 5,364m made every conditioning block purposeful. Single-leg strength work, loaded stair pacing, and weekly check-ins got me to Everest Base Camp strong and steady on descent days.',
      rating: 5,
      verifiedBadge: 'Verified Trekking Client',
      createdAt: '2026-10-29T14:15:00.000Z',
    },
    {
      id: 'seed-test-3',
      clientName: 'Kabir Malhotra',
      clientRole: 'State Taekwondo Competitor · Age 17',
      program: 'Competitive Preparation',
      timeframe: '18 Months · New Delhi',
      outcome: 'State Podium Finish & Faster Round Recovery',
      quote:
        'Suraj coach balances sharp Kukkiwon kicking precision with structured strength and metabolic conditioning. My round-three stamina and hip snap improved dramatically without feeling overtrained before tournament brackets.',
      rating: 5,
      verifiedBadge: 'Verified Competitive Athlete',
      createdAt: '2026-10-12T11:00:00.000Z',
    },
    {
      id: 'seed-test-4',
      clientName: 'Meera & Aarav Sharma',
      clientRole: 'Parent of Youth Athlete (Age 12) · Hauz Khas',
      program: 'Fitness & Conditioning',
      timeframe: '10 Months · Safdarjung Enclave',
      outcome: 'Improved posture, focus & self-defence confidence',
      quote:
        'Starting at age 11, Aarav was shy and spent hours hunched over screens. Coach Suraj guided him through structured martial arts drills and bodyweight fundamentals that built real posture, discipline, and respectful confidence at school.',
      rating: 5,
      verifiedBadge: 'Verified Academy Parent',
      createdAt: '2026-09-21T16:40:00.000Z',
    },
    {
      id: 'seed-test-5',
      clientName: 'Devika Menon',
      clientRole: 'Operations Director · Bengaluru',
      program: 'Online Coaching',
      timeframe: '16 Weeks · Remote Hybrid',
      outcome: 'First unassisted chin-ups & steady meal rhythm',
      quote:
        'Weekly video form reviews felt as attentive as having a coach right beside the rack. Combining progressive strength blocks with his sports nutrition guidelines ended years of guesswork—I finally hit unassisted chin-ups while travelling monthly.',
      rating: 5,
      verifiedBadge: 'Verified Online Client',
      createdAt: '2026-08-14T08:20:00.000Z',
    },
  ],
};

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function atomicWriteJson(filePath: string, data: unknown): void {
  ensureDirs();
  const tmpPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

function readEnquiries(): EnquiryRecord[] {
  ensureDirs();
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      status: item.status || 'new',
    })) as EnquiryRecord[];
  } catch {
    return [];
  }
}

function writeEnquiries(records: EnquiryRecord[]): void {
  atomicWriteJson(ENQUIRIES_FILE, records);
}

function readStudio(): StudioState {
  ensureDirs();
  if (!fs.existsSync(STUDIO_FILE)) {
    return structuredClone(DEFAULT_STUDIO);
  }
  try {
    const raw = fs.readFileSync(STUDIO_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StudioState>;
    return {
      channels: {
        ...DEFAULT_STUDIO.channels,
        ...(parsed.channels ?? {}),
      },
      brandLogoUrl: typeof parsed.brandLogoUrl === 'string' ? parsed.brandLogoUrl : null,
      mediaItems: Array.isArray(parsed.mediaItems) ? parsed.mediaItems : [],
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
    };
  } catch {
    return structuredClone(DEFAULT_STUDIO);
  }
}

function writeStudio(studio: StudioState): void {
  atomicWriteJson(STUDIO_FILE, studio);
}

function deleteLocalUpload(urlPath: string | null | undefined): void {
  if (!urlPath || !urlPath.startsWith('/uploads/')) return;
  const baseName = path.basename(urlPath);
  const fullPath = path.join(UPLOADS_DIR, baseName);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch {
      // Ignore cleanup errors on already-removed files
    }
  }
}

function isValidOptionalUrl(val: string | null): boolean {
  if (!val) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeCleanString(val: unknown, maxLen: number): string | null {
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLen) : null;
}

function getSlotsForDate(dateStr: string, enquiries: EnquiryRecord[]): AvailabilitySlot[] {
  const bookedOnDate = new Set(
    enquiries
      .filter(
        (e) =>
          e.status !== 'archived' &&
          e.preferredDate === dateStr &&
          typeof e.preferredSlot === 'string'
      )
      .map((e) => e.preferredSlot as string)
  );
  return DEFAULT_SLOTS.map((time) => ({
    time,
    booked: bookedOnDate.has(time),
  }));
}

function getUpcomingDays(count = 7): AvailabilityDaySummary[] {
  const enquiries = readEnquiries();
  const days: AvailabilityDaySummary[] = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const slots = getSlotsForDate(dateStr, enquiries);
    const openCount = slots.filter((s) => !s.booked).length;
    const label =
      i === 0
        ? 'Today'
        : i === 1
          ? 'Tomorrow'
          : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    days.push({
      date: dateStr,
      label,
      openCount,
      slots,
    });
  }
  return days;
}

async function createApp() {
  ensureDirs();
  const app = express();
  app.use(express.json({ limit: '8mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));

  app.get('/api/health', (_req, res) => {
    const studio = readStudio();
    const enquiries = readEnquiries();
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      counts: {
        enquiries: enquiries.length,
        mediaItems: studio.mediaItems.length,
        testimonials: studio.testimonials.length,
      },
    });
  });

  // Studio Configuration, Visual Media Spaces & Testimonials
  app.get('/api/studio', (_req, res) => {
    res.json(readStudio());
  });

  app.patch('/api/studio/channels', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const email = sanitizeCleanString(body.email, 140);
    const phoneDisplay = sanitizeCleanString(body.phoneDisplay, 40);
    const whatsappNumber = sanitizeCleanString(body.whatsappNumber, 40);
    const instagram = sanitizeCleanString(body.instagram, 260);
    const facebook = sanitizeCleanString(body.facebook, 260);
    const youtube = sanitizeCleanString(body.youtube, 260);

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address or leave blank.' });
      return;
    }

    if (
      !isValidOptionalUrl(instagram) ||
      !isValidOptionalUrl(facebook) ||
      !isValidOptionalUrl(youtube)
    ) {
      res
        .status(400)
        .json({ error: 'Social links must be complete URLs starting with https:// or http://.' });
      return;
    }

    if (whatsappNumber) {
      const digits = whatsappNumber.replace(/[\s\-()+]/g, '');
      if (digits.length < 7 || digits.length > 16 || !/^\d+$/.test(digits)) {
        res
          .status(400)
          .json({ error: 'WhatsApp number must include 7–16 digits (e.g. +91 98XXXXXXXX).' });
        return;
      }
    }

    const studio = readStudio();
    const updatedChannels: StudioChannels = {
      email,
      phoneDisplay: phoneDisplay || whatsappNumber,
      whatsappNumber,
      instagram,
      facebook,
      youtube,
    };

    const nextStudio: StudioState = {
      ...studio,
      channels: updatedChannels,
    };
    writeStudio(nextStudio);
    res.json(nextStudio);
  });

  app.post('/api/studio/upload', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const slot = typeof body.slot === 'string' ? body.slot.trim() : '';
    const dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl : '';
    const caption = sanitizeCleanString(body.caption, 140) ?? '';
    const tag = sanitizeCleanString(body.tag, 60) ?? '';

    const validSlots: (MediaSlotCategory | 'brandLogo')[] = [
      'brandLogo',
      'portrait',
      'martial_arts',
      'gym_coaching',
      'everest',
    ];
    if (!validSlots.includes(slot as MediaSlotCategory | 'brandLogo')) {
      res.status(400).json({ error: 'Invalid studio media slot specified.' });
      return;
    }

    const match = /^data:image\/(jpeg|jpg|png|webp|svg\+xml);base64,([A-Za-z0-9+/=]+)$/.exec(
      dataUrl
    );
    if (!match) {
      res
        .status(400)
        .json({ error: 'Unsupported image format. Please upload a JPG, PNG, WebP, or SVG image.' });
      return;
    }

    const mimeSubtype = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');
    if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
      res.status(400).json({ error: 'Image file size must be under 5 MB.' });
      return;
    }

    const ext =
      mimeSubtype === 'svg+xml' ? 'svg' : mimeSubtype === 'jpeg' ? 'jpg' : mimeSubtype;
    const fileName = `${slot}-${Date.now()}-${crypto.randomUUID().slice(0, 6)}.${ext}`;
    const destPath = path.join(UPLOADS_DIR, fileName);
    fs.writeFileSync(destPath, buffer);
    const publicUrl = `/uploads/${fileName}`;

    const studio = readStudio();

    if (slot === 'brandLogo') {
      deleteLocalUpload(studio.brandLogoUrl);
      const nextStudio: StudioState = {
        ...studio,
        brandLogoUrl: publicUrl,
      };
      writeStudio(nextStudio);
      res.status(201).json({ studio: nextStudio, url: publicUrl });
      return;
    }

    // If uploading a primary portrait, replace existing portrait slot item to keep hero/profile focused
    let filteredMedia = studio.mediaItems;
    if (slot === 'portrait') {
      const prevPortraits = studio.mediaItems.filter((m) => m.slot === 'portrait');
      prevPortraits.forEach((p) => deleteLocalUpload(p.url));
      filteredMedia = studio.mediaItems.filter((m) => m.slot !== 'portrait');
    }

    const newItem: StudioMediaItem = {
      id: `media-${crypto.randomUUID().slice(0, 8)}`,
      slot: slot as MediaSlotCategory,
      url: publicUrl,
      caption: caption || 'Verified Coach Photography',
      tag: tag || slot.replace('_', ' '),
      createdAt: new Date().toISOString(),
    };

    const nextStudio: StudioState = {
      ...studio,
      mediaItems: [newItem, ...filteredMedia],
    };
    writeStudio(nextStudio);
    res.status(201).json({ studio: nextStudio, item: newItem });
  });

  app.delete('/api/studio/media/:id', (req, res) => {
    const id = req.params.id;
    const studio = readStudio();

    if (id === 'brandLogo') {
      deleteLocalUpload(studio.brandLogoUrl);
      const nextStudio: StudioState = { ...studio, brandLogoUrl: null };
      writeStudio(nextStudio);
      res.json(nextStudio);
      return;
    }

    const target = studio.mediaItems.find((m) => m.id === id);
    if (!target) {
      res.status(404).json({ error: 'Media item not found.' });
      return;
    }

    deleteLocalUpload(target.url);
    const nextStudio: StudioState = {
      ...studio,
      mediaItems: studio.mediaItems.filter((m) => m.id !== id),
    };
    writeStudio(nextStudio);
    res.json(nextStudio);
  });

  app.post('/api/studio/testimonials', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const clientName = sanitizeCleanString(body.clientName, 80);
    const clientRole = sanitizeCleanString(body.clientRole, 100);
    const program = sanitizeCleanString(body.program, 80);
    const timeframe = sanitizeCleanString(body.timeframe, 60) ?? 'Verified Client';
    const outcome = sanitizeCleanString(body.outcome, 120) ?? '';
    const quote = sanitizeCleanString(body.quote, 600);
    const verifiedBadge =
      sanitizeCleanString(body.verifiedBadge, 60) ?? 'Verified Coaching Client';
    const rawRating = Number(body.rating);
    const rating =
      Number.isFinite(rawRating) && rawRating >= 1 && rawRating <= 5
        ? Math.round(rawRating)
        : 5;

    if (!clientName || clientName.length < 2) {
      res.status(400).json({ error: 'Please enter the client or athlete name.' });
      return;
    }
    if (!program) {
      res.status(400).json({ error: 'Please select or enter the coaching track.' });
      return;
    }
    if (!quote || quote.length < 12) {
      res.status(400).json({ error: 'Please write a genuine review (at least 12 characters).' });
      return;
    }

    const studio = readStudio();
    const item: StudentTestimonial = {
      id: `test-${crypto.randomUUID().slice(0, 8)}`,
      clientName,
      ...(clientRole ? { clientRole } : {}),
      program,
      timeframe,
      outcome,
      quote,
      rating,
      verifiedBadge,
      createdAt: new Date().toISOString(),
    };

    const nextStudio: StudioState = {
      ...studio,
      testimonials: [item, ...studio.testimonials],
    };
    writeStudio(nextStudio);
    res.status(201).json({ studio: nextStudio, item });
  });

  app.delete('/api/studio/testimonials/:id', (req, res) => {
    const id = req.params.id;
    const studio = readStudio();
    const nextStudio: StudioState = {
      ...studio,
      testimonials: studio.testimonials.filter((t) => t.id !== id),
    };
    writeStudio(nextStudio);
    res.json(nextStudio);
  });

  // Live Consultation Slot Availability
  app.get('/api/availability', (req, res) => {
    const dateParam = typeof req.query.date === 'string' ? req.query.date.trim() : '';
    if (dateParam) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
        res.status(400).json({ error: 'Invalid date format. Use YYYY-MM-DD.' });
        return;
      }
      const enquiries = readEnquiries();
      const slots = getSlotsForDate(dateParam, enquiries);
      res.json({ date: dateParam, slots });
      return;
    }

    res.json({ days: getUpcomingDays(7) });
  });

  // Enquiry & Booking Management
  app.get('/api/enquiries', (_req, res) => {
    const records = readEnquiries();
    res.json({ enquiries: records });
  });

  app.post('/api/enquiry', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const rawAge = Number(body.age);
    const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const fitnessGoal = typeof body.fitnessGoal === 'string' ? body.fitnessGoal.trim() : '';
    const preferredService =
      typeof body.preferredService === 'string' ? body.preferredService.trim() : '';
    const trainingPreference =
      typeof body.trainingPreference === 'string' ? body.trainingPreference.trim() : '';
    const preferredDate = sanitizeCleanString(body.preferredDate, 20);
    const preferredSlot = sanitizeCleanString(body.preferredSlot, 24);
    const diagnosticSnapshot = sanitizeCleanString(body.diagnosticSnapshot, 300);
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ error: 'Please enter your full name (2–120 characters).' });
      return;
    }

    if (!Number.isFinite(rawAge) || rawAge < 10 || rawAge > 99) {
      res.status(400).json({
        error: 'Coaching eligibility starts at age 10. Please enter a valid age between 10 and 99.',
      });
      return;
    }

    const digitsOnly = contact.replace(/[\s\-()+]/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 16 || !/^\d+$/.test(digitsOnly)) {
      res.status(400).json({
        error: 'Please enter a valid contact / WhatsApp number (at least 7 digits).',
      });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address or leave it blank.' });
      return;
    }

    if (!fitnessGoal || !preferredService) {
      res.status(400).json({
        error: 'Please select your primary fitness goal and preferred coaching service.',
      });
      return;
    }

    const existing = readEnquiries();

    if (preferredDate && preferredSlot) {
      const taken = existing.some(
        (e) =>
          e.status !== 'archived' &&
          e.preferredDate === preferredDate &&
          e.preferredSlot === preferredSlot
      );
      if (taken) {
        res.status(409).json({
          error: `The ${preferredSlot} consultation slot on ${preferredDate} was just booked. Please select another time slot.`,
        });
        return;
      }
    }

    const validPreference =
      trainingPreference === 'Offline — Safdarjung Enclave, New Delhi' ||
      trainingPreference === 'Online Coaching' ||
      trainingPreference === 'Hybrid'
        ? trainingPreference
        : 'Offline — Safdarjung Enclave, New Delhi';

    const referenceId = `SK-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record: EnquiryRecord = {
      referenceId,
      submittedAt: new Date().toISOString(),
      status: 'new',
      fullName,
      age: Math.round(rawAge),
      contact,
      ...(email ? { email } : {}),
      fitnessGoal,
      preferredService,
      trainingPreference: validPreference,
      ...(preferredDate ? { preferredDate } : {}),
      ...(preferredSlot ? { preferredSlot } : {}),
      ...(diagnosticSnapshot ? { diagnosticSnapshot } : {}),
      message: message.slice(0, 1500),
    };

    try {
      existing.unshift(record);
      writeEnquiries(existing);
      res.status(201).json({
        success: true,
        referenceId: record.referenceId,
        submittedAt: record.submittedAt,
        summary: {
          fullName: record.fullName,
          preferredService: record.preferredService,
          trainingPreference: record.trainingPreference,
          preferredDate: record.preferredDate,
          preferredSlot: record.preferredSlot,
        },
      });
    } catch (err) {
      console.error('Failed to persist coaching enquiry:', err);
      res.status(500).json({
        error: 'Unable to record your enquiry right now. Please try again shortly.',
      });
    }
  });

  app.patch('/api/enquiries/:referenceId', (req, res) => {
    const referenceId = req.params.referenceId;
    const body = req.body as Record<string, unknown>;
    const status = typeof body.status === 'string' ? body.status.trim() : '';
    const coachNotes = sanitizeCleanString(body.coachNotes, 500);

    const allowedStatuses: EnquiryStatus[] = [
      'new',
      'contacted',
      'scheduled',
      'completed',
      'archived',
    ];
    const records = readEnquiries();
    const index = records.findIndex((r) => r.referenceId === referenceId);
    if (index === -1) {
      res.status(404).json({ error: 'Enquiry reference not found.' });
      return;
    }

    const updated: EnquiryRecord = {
      ...records[index],
      status: allowedStatuses.includes(status as EnquiryStatus)
        ? (status as EnquiryStatus)
        : records[index].status,
      ...(coachNotes !== null ? { coachNotes } : {}),
    };
    records[index] = updated;
    writeEnquiries(records);
    res.json({ enquiry: updated });
  });

  app.delete('/api/enquiries/:referenceId', (req, res) => {
    const referenceId = req.params.referenceId;
    const records = readEnquiries();
    const filtered = records.filter((r) => r.referenceId !== referenceId);
    if (filtered.length === records.length) {
      res.status(404).json({ error: 'Enquiry reference not found.' });
      return;
    }
    writeEnquiries(filtered);
    res.json({ deleted: referenceId });
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n');
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;
    const pages = ['', '/#about', '/#achievements', '/#coaching', '/#certifications', '/#contact'];
    const urls = pages
      .map(
        (p) =>
          `  <url><loc>${baseUrl}${p}</loc><changefreq>monthly</changefreq><priority>${
            p === '' ? '1.0' : '0.8'
          }</priority></url>`
      )
      .join('\n');
    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void createApp();
