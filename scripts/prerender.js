// Turns the built single-page app into one real HTML file per page, with no browser: the React tree is rendered
// in Node by the server bundle (src/entry-server.tsx). Writes each page's head and body, 404.html, sitemap.xml and
// _redirects, all from the one page list in src/data/pages.ts.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ORIGIN = 'https://glitchtune.com';

const { render, pages, HOME_HEAD } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const shell = readFileSync(join(distDir, 'index.html'), 'utf-8');
if (!shell.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty <div id="root"></div> to fill');

/** Replace one tag in the head, and fail loudly if the template no longer has it. */
function swap(html, pattern, value, what) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${what}`);
  // a function, so "$&" and friends in page text are never read as replacement patterns
  return html.replace(pattern, () => value);
}

function pageHtml({ path, lastmod }, head, body) {
  const url = path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`;
  if (head.canonical !== url) throw new Error(`${path}: SEOHead canonical is ${head.canonical}, expected ${url}`);
  const ogTitle = head.ogTitle || head.title;
  const ogDescription = head.ogDescription || head.description;
  let html = shell;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`, '<title>');
  html = swap(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(head.description)}"`, 'meta description');
  html = swap(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`, 'canonical');
  html = swap(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(ogTitle)}"`, 'og:title');
  html = swap(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(ogDescription)}"`, 'og:description');
  html = swap(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`, 'og:url');
  html = swap(html, /<meta property="og:type" content="[^"]*"/, `<meta property="og:type" content="${head.ogType || 'website'}"`, 'og:type');
  // a page with its own share image (a blog post's hero, 1200x630 like the default) uses it
  if (head.ogImage) html = swap(html, /<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${esc(head.ogImage)}"`, 'og:image');
  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: head.title.replace(/ \| Glitchtune.*$/, ''),
    description: head.description,
    inLanguage: 'en',
    dateModified: lastmod,
    isPartOf: { '@id': `${ORIGIN}/#website` },
    publisher: { '@id': `${ORIGIN}/#organization` },
    ...(path === '/' ? { about: { '@id': `${ORIGIN}/#organization` } } : {}),
    // the page may narrow its type and name its subject; it cannot change its address
    ...(head.page ?? {}),
    '@context': 'https://schema.org',
    '@id': `${url}#webpage`,
    url,
  };
  const blocks = [webPage];
  // a page one level down that does not describe its own trail gets Home > page
  if (path !== '/' && !body.includes('"BreadcrumbList"')) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: webPage.name, item: url },
      ],
    });
  }
  const ld = blocks.map((b) => `  <script type="application/ld+json">${JSON.stringify(b)}</script>\n`).join('');
  html = html.replace('</head>', () => `${ld}  </head>`);
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

const isNotFound = (body) => body.includes('class="lost');
const seen = new Map();

for (const page of pages) {
  const { html: body, head: pageHead } = await render(page.path);
  if (isNotFound(body)) throw new Error(`${page.path} rendered the not-found page: is its route in App.tsx?`);
  const head = page.path === '/' ? HOME_HEAD : pageHead;
  if (!head) throw new Error(`${page.path} renders no <SEOHead>: every inner page needs one`);
  if (seen.has(head.title)) throw new Error(`${page.path} has the same title as ${seen.get(head.title)}: "${head.title}"`);
  seen.set(head.title, page.path);

  // a flat file per page (/pricing -> pricing.html): Netlify serves it at /pricing and itself answers
  // /pricing/ and /pricing.html with a 301 to /pricing, the canonical address
  const out = page.path === '/' ? join(distDir, 'index.html') : join(distDir, `${page.path}.html`);
  mkdirSync(dirname(out), { recursive: true });
  const html = pageHtml(page, head, body);
  writeFileSync(out, html);
  console.log(`Prerendered ${page.path} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
}

// 404.html: Netlify serves it, with a 404 status, for any address that is not a page
{
  const { html: body } = await render('/this-page-does-not-exist');
  if (!isNotFound(body)) throw new Error('an unknown address did not render the not-found page');
  const html = shell
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace(/<title>[^<]*<\/title>/, '<title>Number not in service | Glitchtune</title>')
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace(/\s*<meta property="og:url"[^>]*>/, '');
  writeFileSync(join(distDir, '404.html'), html);
  console.log('Prerendered 404.html');
}

// sitemap.xml
const urls = pages.map(({ path, lastmod }) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) throw new Error(`Invalid lastmod "${lastmod}" for ${path}`);
  return `  <url>\n    <loc>${path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
});
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
);
console.log(`Wrote sitemap.xml with ${urls.length} URLs`);

// _redirects: next to no rules. Each page is a flat file (pricing.html), which Netlify serves at /pricing and
// reaches from /pricing/ and /pricing.html by its own 301. A slash-removing rule here would loop, because
// Netlify matches a rule with or without the trailing slash. A page that shares its name with a folder
// (/solutions, /blog) gets a forced rewrite to its file, so the folder is never looked at for it.
// Unknown addresses fall through to 404.html.
const redirects = [
  '/index.html  /  301!',
  ...pages.filter((p) => p.path !== '/' && existsSync(join(distDir, p.path))).map((p) => `${p.path}  ${p.path}.html  200!`),
];
writeFileSync(join(distDir, '_redirects'), `${redirects.join('\n')}\n`);
console.log('Wrote _redirects');

// llms.txt may only link to pages that exist
const known = new Set(pages.map((p) => p.path));
const llms = readFileSync(join(distDir, 'llms.txt'), 'utf-8');
const broken = [...llms.matchAll(/\]\(https:\/\/glitchtune\.com([^)]*)\)/g)].map((m) => m[1] || '/').filter((p) => !known.has(p));
if (broken.length) throw new Error(`llms.txt links to pages that do not exist: ${broken.join(', ')}`);
if (!existsSync(join(distDir, 'robots.txt'))) throw new Error('robots.txt is missing from dist');
console.log(`\nPrerendered ${pages.length} pages and 404.html.`);
