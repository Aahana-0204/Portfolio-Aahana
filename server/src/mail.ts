import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import type { Config } from './config.js';
export interface Mail {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}
export interface Mailer {
  ready: boolean;
  send: (mail: Mail) => Promise<void>;
}
export function createMailer(config: Config): Mailer {
  const resend = config.RESEND_API_KEY ? new Resend(config.RESEND_API_KEY) : null;
  const smtp =
    config.SMTP_HOST && config.SMTP_USER && config.SMTP_PASS
      ? nodemailer.createTransport({
          host: config.SMTP_HOST,
          port: config.SMTP_PORT,
          secure: config.SMTP_SECURE === 'true',
          auth: { user: config.SMTP_USER, pass: config.SMTP_PASS },
          connectionTimeout: 8000,
          greetingTimeout: 8000,
          socketTimeout: 12000,
        })
      : null;
  return {
    ready: !!(config.MAIL_FROM && (resend || smtp)),
    async send(mail) {
      if (!config.MAIL_FROM) throw new Error('Mail sender not configured');
      if (resend) {
        try {
          const result = await resend.emails.send(
            { from: config.MAIL_FROM, ...mail },
            { signal: AbortSignal.timeout(10000) },
          );
          if (result.error) throw new Error('Email provider rejected message');
          return;
        } catch {
          if (!smtp) throw new Error('Email provider unavailable');
        }
      }
      if (!smtp) throw new Error('Mail transport not configured');
      await smtp.sendMail({ from: config.MAIL_FROM, ...mail });
    },
  };
}
export const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  );
export function brandedEmail(title: string, body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f8f7f2;color:#25251f;font-family:Arial,sans-serif"><div style="max-width:560px;margin:32px auto;padding:32px;border-top:4px solid #b63620"><p style="font-family:Georgia,serif;font-size:28px">aahana.</p><h1 style="font-size:24px;margin-top:32px">${title}</h1>${body}<p style="border-top:1px solid #d5d4ca;padding-top:24px;margin-top:32px;font-size:12px;color:#66665b">Aahana Shukla · Software Engineer</p></div></body></html>`;
}
