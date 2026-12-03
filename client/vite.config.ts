import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { routeMeta } from './src/data/routes';
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const url = new URL(env.VITE_SITE_URL || 'https://aahana-0204.github.io/Portfolio-Aahana/');
  if (!['http:', 'https:'].includes(url.protocol))
    throw new Error('VITE_SITE_URL must be an HTTP(S) URL');
  const siteUrl = url.href.endsWith('/') ? url.href : `${url.href}/`;
  const safeUrl = siteUrl.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    plugins: [
      react(),
      {
        name: 'portfolio-seo',
        transformIndexHtml: {
          order: 'post',
          handler(html, context) {
            const fonts = Object.values(context.bundle || {}).filter(
              (asset) =>
                asset.type === 'asset' &&
                /(?:inter-latin-(?:400|500|600)-normal|(?:outfit|fraunces)-latin-500-normal).*\.woff2$/.test(
                  asset.fileName,
                ),
            );
            return {
              html: html.replaceAll('__SITE_URL__', safeUrl),
              tags: fonts.map((font) => ({
                tag: 'link',
                attrs: {
                  rel: 'preload',
                  href: `${env.VITE_BASE_PATH || '/'}${font.fileName}`,
                  as: 'font',
                  type: 'font/woff2',
                  crossorigin: '',
                },
                injectTo: 'head' as const,
              })),
            };
          },
        },
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`,
          });
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
              routeMeta,
            )
              .map((path) => `<url><loc>${safeUrl}${path.slice(1)}</loc></url>`)
              .join('')}</urlset>`,
          });
        },
      },
    ],
    base: env.VITE_BASE_PATH || '/',
    server: { proxy: { '/api': 'http://127.0.0.1:3000' } },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  };
});
