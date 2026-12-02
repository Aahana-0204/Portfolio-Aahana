import express, { type ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import type { Config } from './config.js';
import { brandedEmail, escapeHtml, type Mailer } from './mail.js';

// Keep plain-text punctuation and line breaks; remove markup and control characters.
const plain = (value: string) =>
  value
    .replace(/<[^>]*>/g, '')
    // eslint-disable-next-line no-control-regex -- Strip unsafe control bytes while preserving line breaks.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim();
const name = z
  .string()
  .max(200)
  .transform(plain)
  .pipe(
    z
      .string()
      .min(2)
      .max(100)
      .refine((value) => !/[\r\n]/.test(value), 'Name must be a single line'),
  );
const contactSchema = z
  .object({
    name,
    email: z.string().trim().max(254).pipe(z.email()),
    phone: z
      .string()
      .trim()
      .max(30)
      .refine(
        (value) =>
          !value || (/^[+()\d .-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ''))),
        'Please enter a valid phone number.',
      )
      .optional()
      .default(''),
    message: z.string().max(10000).transform(plain).pipe(z.string().min(10).max(5000)),
    website: z.string().max(500).optional().default(''),
  })
  .strict();
export function createApp(config: Config, mailer: Mailer) {
  const app = express();
  app.disable('x-powered-by');
  if (config.TRUST_PROXY_HOPS) app.set('trust proxy', config.TRUST_PROXY_HOPS);
  app.use(helmet());
  const origins = config.CLIENT_ORIGIN.split(',').map((origin) => origin.trim());
  app.use((req, res, next) => {
    const origin = req.get('origin');
    if (origin && !origins.includes(origin)) {
      res.status(403).json({ message: 'This origin is not allowed.' });
      return;
    }
    next();
  });
  app.use(
    cors({
      origin: origins,
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    }),
  );
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => res.json({ status: 'ok', mailConfigured: mailer.ready }));
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { message: 'Too many messages. Please try again in 15 minutes or email me directly.' },
  });
  app.post('/api/contact', limiter, async (req, res) => {
    // Silently discard bots without sending mail, even when their other fields are invalid.
    if (typeof req.body?.website === 'string' && req.body.website.trim()) {
      res.json({ message: 'Thank you for reaching out.' });
      return;
    }
    const result = contactSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        message: 'Please check your name, contact details, and message.',
        errors: result.error.flatten().fieldErrors,
      });
      return;
    }
    if (!mailer.ready) {
      res.status(503).json({
        message: 'Email is temporarily unavailable. Please contact me at ' + config.MAIL_TO + '.',
      });
      return;
    }
    const { name, email, phone, message } = result.data;
    try {
      await mailer.send({
        to: config.MAIL_TO,
        replyTo: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\n${message}`,
        html: brandedEmail(
          'A new conversation',
          `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
        ),
      });
    } catch {
      res.status(502).json({
        message: 'Your message could not be delivered. Please try again or email me directly.',
      });
      return;
    }
    try {
      await mailer.send({
        to: email,
        replyTo: config.MAIL_TO,
        subject: 'Thanks for reaching out — Aahana Shukla',
        text: `Hello ${name},\n\nThank you for getting in touch. Your message has reached my inbox. I will get back to you as soon as I can.\n\nAahana Shukla\n${config.MAIL_TO}`,
        html: brandedEmail(
          'Your message is in good hands.',
          `<p>Hello ${escapeHtml(name)},</p><p>Thank you for getting in touch. Your message has reached my inbox. I’ll get back to you as soon as I can.</p><p>Warmly,<br>Aahana Shukla</p>`,
        ),
      });
      res.json({ message: 'Message received. A confirmation is on its way to your inbox.' });
    } catch {
      // Notification was delivered: do not encourage a retry that would duplicate it.
      res.json({
        message: 'Your message reached my inbox, but the confirmation email could not be sent.',
      });
    }
  });
  app.use((_req, res) => res.status(404).json({ message: 'API route not found.' }));
  const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
    void next;
    const status = error.status === 413 ? 413 : 400;
    res
      .status(status)
      .json({ message: status === 413 ? 'Message is too large.' : 'Invalid request body.' });
  };
  app.use(errorHandler);
  return app;
}
