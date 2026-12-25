// Checks the built site the way a crawler that does not run JavaScript sees it, and fails the build on anything
// that would cost a page its place in search: no HTML, a missing or duplicate title, a wrong canonical, no <h1>,
// broken structured data, a link to a page that does not exist, an image without alt text.
// Run after `npm run build`, or on its own: `node scripts/verify-dist.mjs`.
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const ORIGIN = 'https://glitchtune.com';
const errors = [];
const warnings = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const fileFor = (path) => (path === '/' ? join(dist, 'index.html') : join(dist, `${path}.html`));

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf-8');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, '') || '/');
const pathSet = new Set(paths.map((p) => (p === '/' ? '/' : p.replace(/\/$/, ''))));
if (paths.length < 30) fail('sitemap.xml', `only ${paths.length} URLs`);

const titles = new Map();
const descriptions = new Map();
const rows = [];
const fragments = [];
const anchors = new Map();
const entities = new Set();
const references = [];
const dates = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
const inbound = new Map(paths.map((p) => [p, 0]));

for (const path of paths) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    fail(path, 'no HTML file: the page would 404');
    continue;
  }
  const html = readFileSync(file, 'utf-8');
  const url = path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`;
  const head = html.slice(0, html.indexOf('</head>'));
  const rootStart = html.indexOf('<div id="root">');
  const roots = html.split('<div id="root"').length - 1;
  if (roots !== 1) fail(path, `${roots} root elements: the page HTML was spliced in twice or not at all`);
  const body = rootStart >= 0 ? html.slice(rootStart) : '';

  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  if (!title) fail(path, 'no <title>');
  else if (titles.has(title)) fail(path, `same <title> as ${titles.get(title)}`);
  else titles.set(title, path);
  if (title.length > 65) warn(path, `title is ${title.length} characters (Google shows about 60): "${title}"`);

  const desc = decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (!desc) fail(path, 'no meta description');
  else if (descriptions.has(desc)) fail(path, `same meta description as ${descriptions.get(desc)}`);
  else descriptions.set(desc, path);
  if (desc && (desc.length < 70 || desc.length > 165)) warn(path, `meta description is ${desc.length} characters`);

  const canonicals = [...head.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  if (canonicals.length !== 1) fail(path, `${canonicals.length} canonical tags`);
  else if (canonicals[0] !== url) fail(path, `canonical is ${canonicals[0]}, expected ${url}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(head)) fail(path, 'noindex');
  const ogUrl = head.match(/<meta property="og:url" content="([^"]*)"/)?.[1];
  if (ogUrl !== url) fail(path, `og:url is ${ogUrl}`);

  const h1s = [...body.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
  if (h1s.length === 0) fail(path, 'no <h1> in the HTML');
  if (h1s.length > 1) warn(path, `${h1s.length} <h1> elements`);

  const words = text(body).split(' ').length;
  if (words < 150) fail(path, `only ${words} words in the HTML`);
  if (/class="wait"/.test(body)) fail(path, 'a loading fallback was prerendered instead of the content');

  if (body.includes('\uFFFD')) fail(path, 'corrupt UTF-8 in body');
  anchors.set(path, new Set([...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  const types = [];
  const nodes = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      nodes.push(...(data['@graph'] ?? [data]));
      const walk = (n) => {
        if (Array.isArray(n)) n.forEach(walk);
        else if (n && typeof n === 'object') {
          const id = n['@id'];
          if (typeof id === 'string' && id.startsWith(ORIGIN)) {
            if (n['@type']) entities.add(id);
            else references.push([path, id]);
          }
          if (n['@type']) types.push(...[].concat(n['@type']));
          Object.values(n).forEach(walk);
        }
      };
      walk(data);
    } catch (e) {
      fail(path, `structured data does not parse: ${e.message}`);
    }
  }
  const pageNodes = nodes.filter((node) => node['@id'] === url + '#webpage');
  if (pageNodes.length !== 1 || pageNodes[0].url !== url) fail(path, 'expected one canonical page node');
  else {
    if (pageNodes[0].description !== desc) fail(path, 'structured description differs from meta description');
    if (pageNodes[0].dateModified !== dates.get(url)) fail(path, 'dateModified differs from sitemap');
  }
  const trails = nodes.filter((node) => node['@type'] === 'BreadcrumbList');
  if (path !== '/' && (trails.length !== 1 || trails[0].itemListElement.at(-1)?.item !== url)) {
    fail(path, 'breadcrumb must end on this page');
  }
  // WebPage or one of its subtypes (AboutPage, CollectionPage)
  if (!types.some((t) => /^(WebPage|AboutPage|CollectionPage|ContactPage|FAQPage)$/.test(t))) fail(path, 'no WebPage structured data');
  if (path !== '/' && !types.includes('BreadcrumbList')) warn(path, 'no BreadcrumbList');

  for (const m of body.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) fail(path, `image without alt: ${m[0].slice(0, 80)}`);

  for (const m of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = decode(m[1]);
    let target;
    if (href.startsWith('#')) target = path + href;
    else if (href.startsWith('/') && !href.startsWith('//')) target = href;
    else if (href.startsWith(ORIGIN)) target = href.slice(ORIGIN.length) || '/';
    else continue;
    const clean = target.split(/[?#]/)[0] || '/';
    const norm = clean === '/' ? '/' : clean.replace(/\/$/, '');
    const fragment = target.split('#')[1];
    if (fragment && fragment !== 'top') fragments.push([path, norm, fragment]);
    if (/\.[a-z0-9]+$/i.test(norm)) {
      if (!existsSync(join(dist, norm))) fail(path, `link to a missing file: ${href}`);
    } else if (!pathSet.has(norm)) fail(path, `link to a page that does not exist: ${href}`);
    else if (norm !== path) inbound.set(norm, (inbound.get(norm) ?? 0) + 1);
  }

  // a folder index here would make Netlify 301 the canonical /path to /path/
  if (path !== '/' && existsSync(join(dist, path, 'index.html'))) fail(path, 'a folder index.html as well as the flat file');
  rows.push({ path, words, title: title.length, desc: desc.length, schema: [...new Set(types)].length });
}

for (const [path, n] of inbound) if (path !== '/' && n === 0) fail(path, 'orphan: no other page links to it');

for (const [path, id] of references) if (!entities.has(id)) fail(path, 'unresolved structured data reference: ' + id);
for (const [path, to, id] of fragments) if (!anchors.get(to)?.has(id)) fail(path, 'missing anchor: ' + to + '#' + id);

// Keep the public offers, their jump links and the visible plan cards in sync.
if (anchors.has('/pricing')) {
  const html = readFileSync(fileFor('/pricing'), 'utf8');
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => JSON.parse(json)['@graph'] ?? []);
  const offers = nodes.find((node) => node['@id'] === ORIGIN + '/#service')?.offers ?? [];
  if (offers.length !== 3) fail('/pricing', 'expected three priced plans');
  for (const offer of offers) {
    const slug = offer.name.toLowerCase();
    const target = ORIGIN + '/pricing#' + slug;
    if (offer['@id'] !== target || offer.url !== target || !anchors.get('/pricing').has(slug)) {
      fail('/pricing', 'missing offer anchor for ' + slug);
    }
    const card = text((html.split('id="' + slug + '"')[1] || '').split('</ul>')[0]);
    for (const spec of offer.priceSpecification) {
      const amount = '$' + spec.price.toLocaleString('en-US', { maximumFractionDigits: 2 });
      if (!card.includes(amount)) fail('/pricing', slug + ' is missing ' + amount);
    }
  }
}
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap: ' + ORIGIN + '/sitemap.xml') || /^Disallow:\s*\/\s*$/im.test(robots)) {
  fail('robots.txt', 'check sitewide access and sitemap declaration');
}

const notFound = existsSync(join(dist, '404.html')) ? readFileSync(join(dist, '404.html'), 'utf-8') : '';
if (!notFound) fail('404.html', 'missing');
else if (!/<meta name="robots" content="noindex"/.test(notFound)) fail('404.html', 'not noindex');

for (const file of ['robots.txt', 'llms.txt', '_headers']) if (!existsSync(join(dist, file))) fail(file, 'missing');

console.log(`\nverify-dist: ${paths.length} pages checked`);
console.log(`  words min/median/max: ${(() => { const w = rows.map((r) => r.words).sort((a, b) => a - b); return `${w[0]} / ${w[w.length >> 1]} / ${w[w.length - 1]}`; })()}`);
if (warnings.length) console.log(`\n${warnings.length} warnings:\n  ${warnings.join('\n  ')}`);
if (errors.length) {
  console.error(`\n${errors.length} errors:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log('\nNo errors.');
