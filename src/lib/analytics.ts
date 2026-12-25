import { pages } from '../data/pages';

// Conversion events, in GA4's recommended names. Every event goes to window.dataLayer, where Google Tag Manager or
// any other tag can read it. Google Analytics itself loads only when the build has VITE_GA4_ID set (for example
// G-XXXXXXXXXX in the host's environment variables); without it nothing leaves the page.
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Only a known public path, never query strings, fragments or form contents.
// Keep the original entry through client-side navigation without cookies or storage.
const publicPath = () => {
  if (typeof window === 'undefined') return '';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return pages.some((item) => item.path === path) ? path : '';
};
export const landingPage = publicPath();

// Preserve only an allowlisted channel, never the referring URL or arbitrary campaign data.
function discoveryChannel() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return '';
  const sources = ['chatgpt.com', 'chat.openai.com', 'perplexity.ai', 'claude.ai', 'gemini.google.com', 'copilot.microsoft.com', 'google.com', 'bing.com'];
  const tagged = new URLSearchParams(window.location.search).get('utm_source')?.toLowerCase();
  if (tagged === 'chatgpt' || tagged === 'chatgpt.com') return 'chatgpt.com';
  if (!document.referrer) return '';
  const host = new URL(document.referrer).hostname;
  return sources.find((domain) => host === domain || host.endsWith('.' + domain)) ?? '';
}

export const discoverySource = discoveryChannel();

export type AnalyticsEvent =
  | 'generate_lead' // a booking or contact form was sent
  | 'contact_open' // a call-to-action opened the contact form
  | 'click_to_call' // the phone number was tapped
  | 'demo_play' // the voice demo was played
  | 'calculator_use' // the missed-call calculator was used
  | 'calculator_embed_copy'; // its embed code was copied

export function track(event: AnalyticsEvent, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // the object form is what Google Tag Manager's custom-event triggers read; gtag sends it to GA4 when loaded
  const context = { ...params, ...(discoverySource && { discovery_source: discoverySource }), landing_page: landingPage, page: publicPath() };
  window.dataLayer.push({ event, ...context });
  window.gtag?.('event', event, context);
}

/** Load Google Analytics once the page is idle, if the build was given an ID. */
export function initAnalytics() {
  const id = import.meta.env.VITE_GA4_ID as string | undefined;
  if (!id || typeof window === 'undefined' || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag reads the arguments object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
  };
  if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 4000 });
  else setTimeout(load, 2000);
}
