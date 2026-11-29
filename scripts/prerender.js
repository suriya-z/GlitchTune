import { readFileSync, writeFileSync, existsSync } from 'fs';
import { execSync } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import puppeteer from 'puppeteer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');

const routes = [
  '/',
  '/ai-voice-agent-services',
  '/ai-phone-agent',
  '/ai-receptionist',
  '/ai-call-automation',
  '/conversational-ai-services',
  '/faq',
  '/pricing',
  '/blog',
  '/compare/ai-voice-agents-vs-call-centers',
  '/compare/ai-receptionist-vs-answering-service',
  '/blog/why-businesses-still-lose-customers-after-missed-calls',
  '/blog/ai-phone-agent-for-small-business',
  '/solutions',
  '/solutions/healthcare',
  '/solutions/dental',
  '/solutions/real-estate',
  '/solutions/restaurants',
  '/solutions/automotive',
  '/solutions/hospitality',
  '/solutions/financial-services',
  '/solutions/insurance',
  '/solutions/retail',
  '/solutions/home-services',
  '/solutions/legal',
  '/solutions/recruiting',
  '/solutions/logistics',
  '/use-cases/inbound-calls',
  '/use-cases/outbound-calls',
  '/use-cases/appointment-scheduling',
  '/use-cases/lead-qualification',
  '/use-cases/customer-support',
  '/use-cases/after-hours',
];

function serveStatic(dir, port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let filePath = join(dir, req.url === '/' ? 'index.html' : req.url);

      // SPA fallback: if no extension, serve the route's index.html or root index.html
      if (!filePath.includes('.')) {
        const routeIndex = join(filePath, 'index.html');
        try {
          readFileSync(routeIndex);
          filePath = routeIndex;
        } catch {
          filePath = join(dir, 'index.html');
        }
      }

      try {
        const content = readFileSync(filePath);
        const ext = filePath.split('.').pop();
        const mimeTypes = {
          html: 'text/html',
          js: 'application/javascript',
          css: 'text/css',
          svg: 'image/svg+xml',
          png: 'image/png',
          webp: 'image/webp',
          woff2: 'font/woff2',
        };
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(content);
      } catch {
        // SPA fallback
        const fallback = readFileSync(join(dir, 'index.html'));
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(fallback);
      }
    });
    server.listen(port, () => resolve(server));
  });
}

// CI caches node_modules, so puppeteer's postinstall (the Chrome download) is skipped on cached builds.
async function ensureChrome() {
  const custom = process.env.PUPPETEER_EXECUTABLE_PATH;
  if (custom) {
    if (!existsSync(custom)) throw new Error(`PUPPETEER_EXECUTABLE_PATH does not exist: ${custom}`);
    return;
  }
  if (existsSync(await puppeteer.executablePath())) return;
  console.log('Chrome not found, installing it for puppeteer...');
  execSync('npx puppeteer browsers install chrome', { stdio: 'inherit' });
  if (!existsSync(await puppeteer.executablePath())) throw new Error('Chrome install finished but the binary is still missing');
}

async function renderPage(browser, url) {
  const page = await browser.newPage();
  const problems = [];
  page.on('pageerror', (err) => problems.push(`page error: ${err.message}`));
  page.on('requestfailed', (req) => {
    if (req.url().startsWith(url.origin)) problems.push(`request failed: ${req.url()} (${req.failure()?.errorText})`);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.warn(`  console error on ${url.pathname}: ${msg.text()}`);
  });
  await page.evaluateOnNewDocument(() => {
    window.__PRERENDER__ = true;
  });
  await page.goto(url.href, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.waitForSelector('#root > *', { timeout: 10000 });
  const result = await page.evaluate(() => ({
    html: document.getElementById('root').innerHTML,
    h1: document.querySelector('#root h1')?.textContent?.trim() ?? '',
    notFound: !!document.querySelector('#root .lost'),
  }));
  await page.close();
  if (problems.length) throw new Error(`${url.pathname}:\n  ${problems.join('\n  ')}`);
  return result;
}

function injectRoot(html, content, file) {
  if (!html.includes('<div id="root"></div>')) throw new Error(`${file} has no empty <div id="root"></div> to fill`);
  return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
}

async function prerender() {
  const port = 4173;
  const server = await serveStatic(distDir, port);
  console.log(`Static server running on port ${port}`);

  await ensureChrome();
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  // the empty shell, before any route is written into it: the 404 page is built from it
  const shell = readFileSync(join(distDir, 'index.html'), 'utf-8');

  for (const route of routes) {
    const htmlPath = route === '/' ? join(distDir, 'index.html') : join(distDir, route, 'index.html');
    if (!existsSync(htmlPath)) throw new Error(`${htmlPath} is missing: did generate-routes.js run?`);

    const { html: content, h1, notFound } = await renderPage(browser, new URL(route, `http://localhost:${port}`));
    if (notFound) throw new Error(`${route} rendered the not-found page`);
    if (!h1) throw new Error(`${route} rendered without an <h1>`);

    const html = injectRoot(readFileSync(htmlPath, 'utf-8'), content, htmlPath);
    writeFileSync(htmlPath, html);
    console.log(`Prerendered: ${route} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB) h1="${h1.slice(0, 60)}"`);
  }

  // 404.html: static hosts serve it, with a 404 status, for any address that is not a page
  {
    const { html: content, notFound } = await renderPage(browser, new URL('/this-page-does-not-exist', `http://localhost:${port}`));
    if (!notFound) throw new Error('an unknown address did not render the not-found page');
    const html = injectRoot(shell, content, '404 shell')
      .replace(/<title>[^<]*<\/title>/, '<title>Number not in service | Glitchtune</title>')
      .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
      .replace(/\s*<link rel="canonical"[^>]*>/, '');
    writeFileSync(join(distDir, '404.html'), html);
    console.log(`Prerendered: 404.html (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
  }

  await browser.close();
  server.close();
  console.log(`\nPrerendered ${routes.length} routes with full DOM content.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
