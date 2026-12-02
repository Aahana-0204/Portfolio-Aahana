import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { routeMeta } from '../client/src/data/routes';

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  );
async function main() {
  const directory = resolve('client/dist');
  const template = await readFile(join(directory, 'index.html'), 'utf8');
  const site = (
    process.env.VITE_SITE_URL || 'https://aahana-0204.github.io/Portfolio-Aahana/'
  ).replace(/\/$/, '');
  function page(title: string, description: string, path: string, noindex = false) {
    const canonical = site + (path === '/' ? '/' : path);
    let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
    const values: Record<string, string> = {
      description: description,
      'og:title': title,
      'og:description': description,
      'og:url': canonical,
      'twitter:title': title,
      'twitter:description': description,
    };
    html = html.replace(/<meta\b[^>]*>/g, (tag) => {
      const key = tag.match(/(?:name|property)="([^"]+)"/)?.[1];
      return key && values[key]
        ? tag.replace(/content="[^"]*"/, `content="${escapeHtml(values[key])}"`)
        : tag;
    });
    html = html.replace(
      /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
      `$1${escapeHtml(canonical)}$2`,
    );
    if (noindex)
      html = html.replace('</head>', '<meta name="robots" content="noindex,follow"></head>');
    return html;
  }
  for (const [path, meta] of Object.entries(routeMeta)) {
    const target = path === '/' ? directory : join(directory, path.slice(1));
    await mkdir(target, { recursive: true });
    await writeFile(join(target, 'index.html'), page(meta.title, meta.description, path));
  }
  await writeFile(
    join(directory, '404.html'),
    page('Page not found — Aahana Shukla', 'This page could not be found.', '/', true),
  );
  await writeFile(join(directory, '.nojekyll'), '');
  console.log(`Prepared ${Object.keys(routeMeta).length} page entries and a 404 fallback.`);
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
