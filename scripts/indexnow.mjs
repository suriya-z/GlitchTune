// Run after deployment with the changed public paths. A dry run is the default.
// node scripts/indexnow.mjs /pricing /ai-receptionist [--submit]
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const origin = 'https://glitchtune.com';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const args = process.argv.slice(2);
const targets = [...new Set(args.filter((arg) => arg !== '--submit'))];
assert(targets.length > 0, 'Pass the site paths changed in this release, e.g. /pricing');
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const urls = targets.map((path) => {
  const url = origin + path;
  assert(/^\/[a-z0-9/-]*$/.test(path) && sitemap.includes('<loc>' + url + '</loc>'), 'Unknown canonical path: ' + path);
  return url;
});

// This is a public proof-of-host file, deliberately served as plain text.
const files = readdirSync(dist).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
assert.equal(files.length, 1, 'Expected exactly one IndexNow key file');
const key = files[0].slice(0, -4);
assert.equal(readFileSync(join(dist, files[0]), 'utf8').trim(), key);
const payload = { host: new URL(origin).host, key, urlList: urls };
if (!args.includes('--submit')) {
  console.log('Dry run', JSON.stringify(payload, null, 2));
} else {
  const get = async (url) => {
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, 200, url);
    assert(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), url);
    return response.text();
  };
  assert.equal((await get(origin + '/' + files[0])).trim(), key);
  const liveMap = await get(origin + '/sitemap.xml');
  for (const url of urls) {
    assert(liveMap.includes('<loc>' + url + '</loc>'), url);
    const html = await get(url);
    assert(html.includes('<link rel="canonical" href="' + url + '"'), url);
    assert(!/<meta name="robots"[^>]*noindex/i.test(html), url);
    const file = new URL(url).pathname.slice(1) || 'index';
    const local = readFileSync(join(dist, file + '.html'), 'utf8');
    const root = (s) => s.split('<div id="root">')[1]?.split('</body>')[0]?.replace(/\r/g, '').trim();
    assert(root(local) && root(html) === root(local), 'Live page differs from build: ' + url);
  }
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    signal: AbortSignal.timeout(30000),
  });
  console.log('IndexNow response', response.status, 'for', urls.length, 'URLs');
  assert([200, 202].includes(response.status), 'Check the response before resubmitting');
}
