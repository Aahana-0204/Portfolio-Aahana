import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { createApp } from './app.js';
import { getConfig } from './config.js';
import { createMailer } from './mail.js';
const config = getConfig({
  CLIENT_ORIGIN: 'https://portfolio.example',
  MAIL_FROM: 'Aahana <hello@example.com>',
});
const valid = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  message: 'I would love to discuss a software engineering role.',
  website: '',
  phone: '+1 (202) 555-0123',
};
function setup(ready = true) {
  const send = vi.fn().mockResolvedValue(undefined);
  return { send, app: createApp(config, { ready, send }) };
}
describe('contact API', () => {
  it('reports readiness without exposing credentials', async () => {
    const { app } = setup(false);
    const r = await request(app).get('/api/health');
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ status: 'ok', mailConfigured: false });
  });
  it('sends notification and branded confirmation, with correct reply addresses', async () => {
    const { app, send } = setup();
    const r = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://portfolio.example')
      .send(valid);
    expect(r.status).toBe(200);
    expect(send).toHaveBeenCalledTimes(2);
    expect(send.mock.calls[0][0]).toMatchObject({ to: config.MAIL_TO, replyTo: valid.email });
    expect(send.mock.calls[1][0]).toMatchObject({ to: valid.email, replyTo: config.MAIL_TO });
    expect(send.mock.calls[1][0].html).toContain('Aahana Shukla');
    expect(send.mock.calls[0][0].text).toContain('Phone: +1 (202) 555-0123');
    expect(send.mock.calls[0][0].html).toContain('+1 (202) 555-0123');
    expect(r.headers['access-control-allow-origin']).toBe('https://portfolio.example');
  });
  it.each([
    { ...valid, email: 'invalid' },
    { ...valid, phone: 'not a phone' },
    { ...valid, phone: '+123\r\nBcc: x@y.com' },
    { ...valid, message: 'x' },
    { ...valid, name: '<b></b>' },
    { ...valid, name: 'Alex\r\nBcc: x@y.com' },
  ])('rejects malformed input without sending mail', async (payload) => {
    const { app, send } = setup();
    expect((await request(app).post('/api/contact').send(payload)).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });
  it('accepts messages without an optional phone number', async () => {
    const { app, send } = setup();
    const { phone: _phone, ...withoutPhone } = valid;
    void _phone;
    expect((await request(app).post('/api/contact').send(withoutPhone)).status).toBe(200);
    expect(send.mock.calls[0][0].text).toContain('Phone: Not provided');
  });
  it('strips markup and escapes mail HTML', async () => {
    const { app, send } = setup();
    await request(app)
      .post('/api/contact')
      .send({
        ...valid,
        name: '<b>Alex & Co</b>',
        message: '<img src=x onerror=alert(1)>Hello there & welcome to this project.',
      });
    expect(send.mock.calls[0][0].html).not.toContain('<img');
    expect(send.mock.calls[0][0].html).toContain('Alex &amp; Co');
  });
  it('ignores honeypot submissions', async () => {
    const { app, send } = setup();
    expect((await request(app).post('/api/contact').send({ website: 'spam' })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
  it('rejects unapproved origins', async () => {
    const { app, send } = setup();
    expect(
      (
        await request(app)
          .post('/api/contact')
          .set('Origin', 'https://untrusted.example')
          .send(valid)
      ).status,
    ).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });
  it('fails clearly when mail is unconfigured', async () => {
    const { app, send } = setup(false);
    expect((await request(app).post('/api/contact').send(valid)).status).toBe(503);
    expect(send).not.toHaveBeenCalled();
  });
  it('does not send a confirmation if notification fails', async () => {
    const { app, send } = setup();
    send.mockRejectedValueOnce(new Error('provider failure'));
    expect((await request(app).post('/api/contact').send(valid)).status).toBe(502);
    expect(send).toHaveBeenCalledTimes(1);
  });
  it('reports partial success if only confirmation fails', async () => {
    const { app, send } = setup();
    send.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('confirmation failure'));
    const r = await request(app).post('/api/contact').send(valid);
    expect(r.status).toBe(200);
    expect(r.body.message).toContain('confirmation email could not be sent');
  });
  it('limits submissions per IP', async () => {
    const { app } = setup();
    for (let n = 0; n < 5; n++) await request(app).post('/api/contact').send(valid);
    const r = await request(app).post('/api/contact').send(valid);
    expect(r.status).toBe(429);
    expect(r.headers['ratelimit']).toBeDefined();
  });
  it('handles malformed JSON and oversized bodies', async () => {
    const { app } = setup();
    expect(
      (await request(app).post('/api/contact').set('Content-Type', 'application/json').send('{'))
        .status,
    ).toBe(400);
    expect(
      (
        await request(app)
          .post('/api/contact')
          .send({ ...valid, message: 'x'.repeat(20000) })
      ).status,
    ).toBe(413);
  });
  it('marks mail unavailable when credentials are missing', () => {
    expect(createMailer(config).ready).toBe(false);
  });
});
