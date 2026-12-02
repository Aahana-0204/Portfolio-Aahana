import 'dotenv/config';
import { getConfig } from './config.js';
import { createMailer } from './mail.js';
import { createApp } from './app.js';
const config = getConfig();
const mailer = createMailer(config);
if (!mailer.ready)
  console.warn(
    'Email is not configured. Set MAIL_FROM and Resend or SMTP credentials in server/.env.',
  );
const server = createApp(config, mailer).listen(config.PORT, () =>
  console.log(`Portfolio API listening on port ${config.PORT}`),
);
for (const signal of ['SIGTERM', 'SIGINT'])
  process.on(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10000).unref();
  });
