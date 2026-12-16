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
} from './src/types/studio.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

const DEFAULT_SLOTS = [
  '07:00 IST',
  '08:30 IST',
  '10:00 IST',
  '17:00 IST',
  '18:30 IST',
  '20:00 IST',
];

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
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
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  });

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
        error: 'Eligibility starts at age 10. Please enter a valid age between 10 and 99.',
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
        error: 'Please select your primary focus and preferred track.',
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
      console.error('Failed to persist enquiry:', err);
      res.status(500).json({
        error: 'Unable to record your enquiry right now. Please try again shortly.',
      });
    }
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n');
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;
    const pages = [
      '',
      '/#about',
      '/#performance',
      '/#racing',
      '/#training',
      '/#journal',
      '/#contact',
    ];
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
