import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');

// lastmod is the date the page's content last changed; leave it null when that date isn't known.
const routes = [
  {
    path: '/ai-voice-agent-services',
    lastmod: '2026-11-29',
    title: 'AI Voice Agents That Handle Calls Like Real Humans | Glitchtune',
    description: 'Conversational AI that answers instantly, qualifies leads, and handles thousands of calls at once. Built for teams that need scale without sacrificing quality.',
  },
  {
    path: '/ai-phone-agent',
    lastmod: '2026-11-29',
    title: 'AI Phone Agents for Real-Time Customer Conversations | Glitchtune',
    description: 'An AI phone agent that picks up, qualifies, books, and follows up -- without scripts, hold music, or burnout. Inbound and outbound, around the clock.',
  },
  {
    path: '/ai-receptionist',
    lastmod: '2026-11-29',
    title: 'Never Miss Another Business Call With an AI Receptionist | Glitchtune',
    description: 'Every missed call is a missed opportunity. An AI receptionist that answers, books, and routes -- instantly, professionally, and without lunch breaks.',
  },
  {
    path: '/ai-call-automation',
    lastmod: '2026-11-29',
    title: 'AI Call Automation Without Hiring More Staff | Glitchtune',
    description: 'Stop hiring for call volume you can automate. AI call automation that handles routing, follow-ups, and workflows -- so your team focuses on calls that actually need them.',
  },
  {
    path: '/conversational-ai-services',
    lastmod: '2026-11-29',
    title: 'Conversational AI That Actually Resolves Customer Issues | Glitchtune',
    description: 'Beyond chatbots and IVR menus. Conversational AI that understands context, remembers the thread, and actually resolves issues across voice and text.',
  },
  {
    path: '/faq',
    lastmod: '2026-11-29',
    title: 'AI Voice Agent FAQ | Glitchtune',
    description: 'Pricing, setup time, integrations, compliance, and what happens when the AI gets stuck. Straight answers, no fluff.',
  },
  {
    path: '/pricing',
    lastmod: null,
    title: 'AI Voice Agent Pricing & Plans | Glitchtune',
    description: 'Simple, predictable pricing for AI voice agents. Use the call volume calculator to find your perfect plan with transparent monthly minutes and no surprise bills.',
  },
  {
    path: '/compare/ai-voice-agents-vs-call-centers',
    lastmod: '2026-11-29',
    title: 'AI Voice Agents vs Call Centers — Lower Cost, Zero Hold Times | Glitchtune',
    description: 'Compare Glitchtune vs Traditional Call Center: Traditional call centers are expensive, slow to scale, and inconsistent. AI voice agents deliver 24/7 coverage on a monthly plan priced by the minute.',
  },
  {
    path: '/compare/ai-receptionist-vs-answering-service',
    lastmod: '2026-11-29',
    title: 'AI Receptionist vs Answering Service: Which Fits Your Business | Glitchtune',
    description: 'Compare Glitchtune vs Answering Service: What an AI receptionist does better, where a human answering service is still the better fit, and how the costs compare.',
  },
  {
    path: '/blog',
    lastmod: null,    title: 'AI Voice Agent Insights & Resources | Glitchtune Blog',
    description: 'Expert analysis on AI voice technology, call automation ROI, and customer experience optimization for modern businesses.',
  },
  {
    path: '/blog/why-businesses-still-lose-customers-after-missed-calls',
    lastmod: '2026-11-29',
    title: 'Why Businesses Still Lose Customers After the First Missed Call | Glitchtune',
    description: "Most businesses never realize how many opportunities disappear between 'we missed your call' and the customer moving on. Here's what's actually happening.",
  },
  {
    path: '/blog/ai-phone-agent-for-small-business',
    lastmod: '2026-11-29',
    title: 'AI Phone Agent for Small Business: A Buyer’s Guide | Glitchtune',
    description: 'What an AI phone agent does for a small business, what it costs, what to check before you buy, and when it is not the right fit.',
  },
  {
    path: '/solutions',
    lastmod: '2026-11-28',
    title: "AI voice agent solutions | Glitchtune",
    description: "AI voice agents by industry and by kind of call. Each page shows the calls the agent takes, one call from start to finish and what it leaves in your systems.",
  },
  {
    path: '/solutions/healthcare',
    lastmod: '2026-11-29',
    title: "AI voice agents for healthcare | Glitchtune",
    description: "An agent that answers the clinic phone, books and moves visits, and reminds patients the day before. Every change lands in your calendar while the caller is still on the line.",
  },
  {
    path: '/solutions/dental',
    lastmod: '2026-11-29',
    title: "AI voice agents for dental practices | Glitchtune",
    description: "An agent that answers the practice phone, books cleanings and new-patient exams, calls patients who are due for recall and gets dental emergencies to a person fast.",
  },
  {
    path: '/solutions/real-estate',
    lastmod: '2026-11-28',
    title: "AI voice agents for real estate | Glitchtune",
    description: "An agent that picks up every property enquiry, asks about budget and area, and books the viewing. Your agents get a warm lead with the notes attached.",
  },
  {
    path: '/solutions/restaurants',
    lastmod: '2026-11-28',
    title: "AI voice agents for restaurants | Glitchtune",
    description: "An agent that takes phone orders and table bookings through the rush, so nobody leaves the pass to answer the phone.",
  },
  {
    path: '/solutions/automotive',
    lastmod: '2026-11-28',
    title: "AI voice agents for automotive | Glitchtune",
    description: "An agent for dealerships and workshops. It books service, reserves the loaner car and calls customers whose service is due.",
  },
  {
    path: '/solutions/hospitality',
    lastmod: '2026-11-28',
    title: "AI voice agents for travel and hospitality | Glitchtune",
    description: "An agent for hotels, guesthouses and travel desks. It takes reservations, answers guest requests and handles changes at any hour.",
  },
  {
    path: '/solutions/financial-services',
    lastmod: '2026-11-28',
    title: "AI voice agents for financial services | Glitchtune",
    description: "An agent for lenders, advisors and banks. It answers routine calls, books advisor meetings and hands sensitive requests to your team.",
  },
  {
    path: '/solutions/insurance',
    lastmod: '2026-11-28',
    title: "AI voice agents for insurance | Glitchtune",
    description: "An agent for brokers and insurers. It starts quotes, logs new claims and tells callers where their claim stands.",
  },
  {
    path: '/solutions/retail',
    lastmod: '2026-11-28',
    title: "AI voice agents for retail and e-commerce | Glitchtune",
    description: "An agent that answers the questions that fill a support line: where is my order, can I return it, is it in stock.",
  },
  {
    path: '/solutions/home-services',
    lastmod: '2026-11-28',
    title: "AI voice agents for home services | Glitchtune",
    description: "An agent for plumbers, electricians, HVAC and cleaning teams. It takes the job details, books the visit and sends emergencies to whoever is on call.",
  },
  {
    path: '/solutions/legal',
    lastmod: '2026-11-28',
    title: "AI voice agents for law firms | Glitchtune",
    description: "An agent that answers new client calls, asks the intake questions and books the consultation with the right lawyer.",
  },
  {
    path: '/solutions/recruiting',
    lastmod: '2026-11-28',
    title: "AI voice agents for recruiting | Glitchtune",
    description: "An agent that calls applicants, asks the screening questions and books the interviews, so recruiters spend their time on the shortlist.",
  },
  {
    path: '/solutions/logistics',
    lastmod: '2026-11-28',
    title: "AI voice agents for logistics | Glitchtune",
    description: "An agent for carriers and delivery teams. It tells callers where the shipment is, rebooks missed deliveries and confirms pickup slots.",
  },
  {
    path: '/use-cases/inbound-calls',
    lastmod: '2026-11-28',
    title: "AI voice agents for inbound calls | Glitchtune",
    description: "An agent that picks up every call to your number on the first ring, works out what the caller needs and either handles it or hands it to the right person.",
  },
  {
    path: '/use-cases/outbound-calls',
    lastmod: '2026-11-28',
    title: "AI voice agents for outbound calls | Glitchtune",
    description: "An agent that makes the calls your team never gets to: reminders, follow-ups, call-backs and renewals. It works through the list and books what it can.",
  },
  {
    path: '/use-cases/appointment-scheduling',
    lastmod: '2026-11-28',
    title: "AI voice agents for appointment scheduling | Glitchtune",
    description: "An agent that books, moves and cancels appointments on the phone and writes each change into your calendar before the call ends.",
  },
  {
    path: '/use-cases/lead-qualification',
    lastmod: '2026-11-28',
    title: "AI voice agents for lead qualification | Glitchtune",
    description: "An agent that calls or answers every new lead, asks the questions your sales team cares about and books the ones worth a meeting.",
  },
  {
    path: '/use-cases/customer-support',
    lastmod: '2026-11-28',
    title: "AI voice agents for customer support | Glitchtune",
    description: "An agent that solves the routine calls on your support line and hands the hard ones to your team with the story already written down.",
  },
  {
    path: '/use-cases/after-hours',
    lastmod: '2026-11-28',
    title: "AI voice agents for after-hours calls | Glitchtune",
    description: "An agent that answers when the office is closed: nights, weekends and holidays. Routine calls are handled, and urgent ones reach the person on call.",
  },
];

const baseHtml = readFileSync(join(distDir, 'index.html'), 'utf-8');

for (const route of routes) {
  let html = baseHtml;

  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${route.title}</title>`
  );

  html = html.replace(
    /<meta name="description" content="[^"]*"/,
    `<meta name="description" content="${route.description}"`
  );

  html = html.replace(
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="https://glitchtune.com${route.path}"`
  );

  html = html.replace(
    /<meta property="og:title" content="[^"]*"/,
    `<meta property="og:title" content="${route.title}"`
  );

  html = html.replace(
    /<meta property="og:description" content="[^"]*"/,
    `<meta property="og:description" content="${route.description}"`
  );

  html = html.replace(
    /<meta property="og:url" content="[^"]*"/,
    `<meta property="og:url" content="https://glitchtune.com${route.path}"`
  );

  const pageUrl = `https://glitchtune.com${route.path}`;
  const pageName = route.title.replace(/ \| Glitchtune$/, '').replace(/"/g, '\\"');
  const webPage = /\{"@type": "WebPage", "@id": "[^"]*", "url": "[^"]*", "name": "[^"]*",/;
  if (!webPage.test(html)) throw new Error('WebPage node not found in index.html structured data');
  html = html.replace(
    webPage,
    `{"@type": "WebPage", "@id": "${pageUrl}#webpage", "url": "${pageUrl}", "name": "${pageName}",`
  );

  const outDir = join(distDir, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
}

console.log(`Generated ${routes.length} route HTML files with unique content and meta tags.`);

const HOME_LASTMOD = null;
const entries = [{ path: '/', lastmod: HOME_LASTMOD }, ...routes].map(({ path, lastmod }) => {
  if (lastmod !== null && !/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
    throw new Error(`Invalid lastmod "${lastmod}" for ${path}`);
  }
  const loc = `https://glitchtune.com${path}`;
  return `  <url>\n    <loc>${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}  </url>`;
});
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
);
console.log(`Generated sitemap.xml with ${entries.length} URLs.`);

const known = new Set(['/', ...routes.map((r) => r.path)]);
const llms = readFileSync(join(distDir, 'llms.txt'), 'utf-8');
const llmsLinks = [...llms.matchAll(/\]\(https:\/\/glitchtune\.com([^)]*)\)/g)].map((m) => m[1] || '/');
const broken = llmsLinks.filter((p) => !known.has(p));
if (broken.length) throw new Error(`llms.txt links to pages that do not exist: ${broken.join(', ')}`);
if (llms.includes('\u2014')) throw new Error('llms.txt contains an em dash');
console.log(`Checked ${llmsLinks.length} llms.txt links.`);
