/*
 * Glitchtune missed call cost calculator, embeddable. https://glitchtune.com/tools/missed-call-calculator
 * Paste the snippet from that page. It renders into <div id="glitchtune-missed-call-calculator">, or just
 * before this script if that div is missing. Everything stays in the reader's browser: no cookies, no
 * tracking, no requests. Same formula as the page: missed a week x 52 / 12 x conversion x customer value.
 */
(() => {
  const script = document.currentScript;
  let host = document.getElementById('glitchtune-missed-call-calculator');
  if (!host && script) {
    host = document.createElement('div');
    script.before(host);
  }
  if (!host || host.shadowRoot) return;

  const PAGE = 'https://glitchtune.com/tools/missed-call-calculator';
  const fields = [
    { id: 'missed', label: 'Calls you miss in a week', max: 500, step: 1, value: 15, unit: '' },
    { id: 'rate', label: 'Missed callers who would have become customers', max: 100, step: 1, value: 30, unit: '%' },
    { id: 'value', label: 'What a new customer is worth to you', max: 100000, step: 10, value: 600, unit: '$' },
  ];
  const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const num = (n) => (n < 10 ? n.toFixed(1).replace(/\.0$/, '') : Math.round(n).toLocaleString('en-US'));

  const root = host.attachShadow({ mode: 'open' });
  const css = `
  :host { display: block; max-width: 640px; font: 16px/1.5 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; color: #141414; }
  .gt { border: 1px solid #d9d6cf; background: #faf9f6; padding: 20px; }
  h2 { margin: 0 0 4px; font-size: 20px; line-height: 1.25; }
  .sub { margin: 0 0 18px; color: #555; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
  label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 6px; }
  .field { margin-bottom: 14px; }
  .in { display: flex; align-items: center; gap: 6px; }
  input { width: 100%; min-height: 44px; box-sizing: border-box; padding: 0 10px; font: inherit; font-size: 18px; border: 1px solid #b9b5ac; background: #fff; color: #141414; }
  input:focus { outline: 2px solid #b37f00; outline-offset: 1px; }
  .out { border-left: 4px solid #ffb800; padding-left: 16px; }
  .k { margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: #555; }
  .big { margin: 2px 0; font-size: 40px; font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums; }
  .yr { margin: 0 0 14px; font-size: 14px; color: #333; }
  dl { margin: 0; font-size: 14px; }
  dl div { display: flex; justify-content: space-between; gap: 12px; padding: 6px 0; border-top: 1px solid #e4e1da; }
  dd { margin: 0; font-variant-numeric: tabular-nums; font-weight: 600; }
  .foot { margin: 16px 0 0; font-size: 13px; color: #555; }
  a { color: #7a5600; }
`;
  // a constructed sheet works on hosts whose CSP blocks inline <style>; older browsers get the <style>
  let styleTag = '';
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    root.adoptedStyleSheets = [sheet];
  } catch {
    styleTag = `<style>${css}</style>`;
  }
  root.innerHTML = `${styleTag}
<div class="gt">
  <h2>What do missed calls cost you?</h2>
  <p class="sub">Three numbers from your own business. Nothing you type leaves this page.</p>
  <div class="grid">
    <form>${fields
      .map(
        (f) => `
      <div class="field">
        <label for="gt-${f.id}">${f.label}</label>
        <div class="in">${f.unit === '$' ? '<span aria-hidden="true">$</span>' : ''}
          <input id="gt-${f.id}" type="number" inputmode="numeric" min="0" max="${f.max}" step="${f.step}" value="${f.value}">
          ${f.unit === '%' ? '<span aria-hidden="true">%</span>' : ''}</div>
      </div>`
      )
      .join('')}
    </form>
    <div class="out" aria-live="polite">
      <p class="k">Lost to missed calls</p>
      <p class="big" data-o="month"></p>
      <p class="yr">a month, or <span data-o="year"></span> a year</p>
      <dl>
        <div><dt>Missed calls a month</dt><dd data-o="calls"></dd></div>
        <div><dt>Customers lost a month</dt><dd data-o="customers"></dd></div>
      </dl>
    </div>
  </div>
  <p class="foot"><a href="${PAGE}#method" target="_blank" rel="noopener">How this is worked out</a> · Calculator by <a href="${PAGE}" target="_blank" rel="noopener">Glitchtune</a></p>
</div>`;

  const read = (id) => {
    const f = fields.find((x) => x.id === id);
    return Math.min(f.max, Math.max(0, Number(root.getElementById('gt-' + id).value) || 0));
  };
  const put = (k, text) => (root.querySelector(`[data-o="${k}"]`).textContent = text);
  const update = () => {
    const calls = (read('missed') * 52) / 12;
    const customers = calls * (read('rate') / 100);
    const month = customers * read('value');
    put('month', usd(month));
    put('year', usd(month * 12));
    put('calls', num(calls));
    put('customers', num(customers));
  };
  root.querySelector('form').addEventListener('input', update);
  root.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
  update();
})();
