// Build-time renderer: turns each page into HTML in Node, with no browser, so any host that runs `npm run build`
// (Netlify, Bolt, a laptop) ships real HTML. scripts/prerender.js calls it.
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { Writable } from 'node:stream';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { preload } from './routes';
import { serverHead, type SEOHeadProps } from './components/SEOHead';

export { pages, HOME_HEAD } from './data/pages';

export async function render(url: string): Promise<{ html: string; head: SEOHeadProps | null }> {
  await preload(url);
  serverHead.current = null;
  const html = await new Promise<string>((resolve, reject) => {
    let out = '';
    const sink = new Writable({
      write(chunk, _enc, done) {
        out += chunk.toString();
        done();
      },
      final(done) {
        resolve(out);
        done();
      },
    });
    const stream = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        // wait for every lazy section, so the HTML holds the whole page rather than its loading fallbacks
        onAllReady: () => stream.pipe(sink),
        onShellError: reject,
        onError: reject,
      }
    );
  });
  return { html, head: serverHead.current };
}
