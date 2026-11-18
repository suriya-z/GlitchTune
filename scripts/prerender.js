import { readFileSync, writeFileSync, mkdirSync } from 'fs';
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

async function prerender() {
  const port = 4173;
  const server = await serveStatic(distDir, port);
  console.log(`Static server running on port ${port}`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  for (const route of routes) {
    const page = await browser.newPage();
    const url = `http://localhost:${port}${route}`;

    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait for React to render content inside #root
    await page.waitForSelector('#root > *', { timeout: 10000 });

    // Get the rendered HTML inside #root
    const renderedContent = await page.evaluate(() => {
      return document.getElementById('root').innerHTML;
    });

    // Read the existing HTML file for this route
    let htmlPath;
    if (route === '/') {
      htmlPath = join(distDir, 'index.html');
    } else {
      htmlPath = join(distDir, route, 'index.html');
    }

    let html = readFileSync(htmlPath, 'utf-8');

    // Replace empty <div id="root"></div> with pre-rendered content
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${renderedContent}</div>`
    );

    writeFileSync(htmlPath, html);
    console.log(`Prerendered: ${route} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);

    await page.close();
  }

  await browser.close();
  server.close();
  console.log(`\nPrerendered ${routes.length} routes with full DOM content.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
