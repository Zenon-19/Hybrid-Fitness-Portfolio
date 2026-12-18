import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'contact-messages.json');

interface ContactMessageRecord {
  referenceId: string;
  submittedAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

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

function readMessages(): ContactMessageRecord[] {
  ensureDirs();
  if (!fs.existsSync(MESSAGES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessageRecord[]) : [];
  } catch {
    return [];
  }
}

async function dispatchOptionalNotification(record: ContactMessageRecord): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;

  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:') return;
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'portfolio_contact_message',
        referenceId: record.referenceId,
        submittedAt: record.submittedAt,
        name: record.name,
        email: record.email,
        subject: record.subject,
        message: record.message,
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch (err) {
    console.warn('Contact notification webhook skipped:', err);
  }
}

async function createApp() {
  ensureDirs();
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    // Honeypot anti-spam trap: silently succeed if automated bot filled hidden field
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(200).json({
        success: true,
        referenceId: `MSG-${Date.now().toString(36).toUpperCase().slice(-6)}`,
        submittedAt: new Date().toISOString(),
      });
      return;
    }

    // Timing check to filter instant bot POSTs without harming real users
    const elapsedMs = Number(body.elapsedMs);
    if (Number.isFinite(elapsedMs) && elapsedMs < 800) {
      res.status(400).json({
        error: 'Submission was too fast. Please wait a moment and try again.',
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please enter your name (2–100 characters).' });
      return;
    }

    if (!email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (subject.length < 2 || subject.length > 140) {
      res.status(400).json({ error: 'Please enter a subject (2–140 characters).' });
      return;
    }

    if (message.length < 10 || message.length > 2000) {
      res.status(400).json({ error: 'Please write a message (10–2000 characters).' });
      return;
    }

    const record: ContactMessageRecord = {
      referenceId: `MSG-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      name,
      email,
      subject,
      message,
    };

    try {
      const existing = readMessages();
      existing.unshift(record);
      atomicWriteJson(MESSAGES_FILE, existing);
      await dispatchOptionalNotification(record);
      res.status(201).json({
        success: true,
        referenceId: record.referenceId,
        submittedAt: record.submittedAt,
      });
    } catch (err) {
      console.error('Failed to store contact message:', err);
      res.status(500).json({
        error: 'Unable to send your message right now. Please try again shortly.',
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
      '/#training',
      '/#events',
      '/#certificates',
      '/#gallery',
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
