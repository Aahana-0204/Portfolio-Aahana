import { z } from 'zod';
const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173,http://127.0.0.1:5173'),
  MAIL_TO: z.email().default('aahanashukla54@gmail.com'),
  MAIL_FROM: z
    .string()
    .refine(
      (value) =>
        !value ||
        (!/[\r\n]/.test(value) &&
          z.email().safeParse(value.match(/<([^<>]+)>$/)?.[1] || value).success),
      'MAIL_FROM must be an email or a display name with <email>',
    )
    .default(''),
  RESEND_API_KEY: z.string().default(''),
  SMTP_HOST: z.string().default(''),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: z.enum(['true', 'false']).default('false'),
  SMTP_USER: z.string().default(''),
  SMTP_PASS: z.string().default(''),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5).default(0),
});
export type Config = z.infer<typeof schema>;
export function getConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const config = schema.parse(env);
  for (const origin of config.CLIENT_ORIGIN.split(',').map((s) => s.trim())) {
    const url = new URL(origin);
    if (!['https:', 'http:'].includes(url.protocol) || url.origin !== origin)
      throw new Error(
        'CLIENT_ORIGIN must contain exact origins without paths or trailing slashes.',
      );
    if (env.NODE_ENV === 'production' && url.protocol !== 'https:')
      throw new Error('Production CLIENT_ORIGIN must use HTTPS.');
  }
  return config;
}
