import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');

const routes = [
  {
    path: '/ai-voice-agent-services',
    title: 'AI Voice Agents That Handle Calls Like Real Humans | Glitchtune',
    description: 'Conversational AI that answers instantly, qualifies leads, and handles thousands of calls at once. Built for teams that need scale without sacrificing quality.',
  },
  {
    path: '/ai-phone-agent',
    title: 'AI Phone Agents for Real-Time Customer Conversations | Glitchtune',
    description: 'An AI phone agent that picks up, qualifies, books, and follows up -- without scripts, hold music, or burnout. Inbound and outbound, around the clock.',
  },
  {
    path: '/ai-receptionist',
    title: 'Never Miss Another Business Call With an AI Receptionist | Glitchtune',
    description: 'Every missed call is a missed opportunity. An AI receptionist that answers, books, and routes -- instantly, professionally, and without lunch breaks.',
  },
  {
    path: '/ai-call-automation',
    title: 'AI Call Automation Without Hiring More Staff | Glitchtune',
    description: 'Stop hiring for call volume you can automate. AI call automation that handles routing, follow-ups, and workflows -- so your team focuses on calls that actually need them.',
  },
  {
    path: '/conversational-ai-services',
    title: 'Conversational AI That Actually Resolves Customer Issues | Glitchtune',
    description: 'Beyond chatbots and IVR menus. Conversational AI that understands context, remembers the thread, and actually resolves issues across voice and text.',
  },
  {
    path: '/faq',
    title: 'AI Voice Agent FAQ | Glitchtune',
    description: 'Pricing, setup time, integrations, compliance, and what happens when the AI gets stuck. Straight answers, no fluff.',
  },
  {
    path: '/pricing',
    title: 'AI Voice Agent Pricing & Plans | Glitchtune',
    description: 'Simple, predictable pricing for AI voice agents. Use the call volume calculator to find your perfect plan with transparent monthly minutes and no surprise bills.',
  },
  {
    path: '/compare/ai-voice-agents-vs-call-centers',
    title: 'AI Voice Agents vs Call Centers — 95% Lower Cost, Zero Hold Times | Glitchtune',
    description: 'Compare Glitchtune vs Traditional Call Center: Traditional call centers are expensive, slow to scale, and inconsistent. AI voice agents deliver 24/7 coverage at 95% lower cost.',
  },
  {
    path: '/compare/ai-receptionist-vs-answering-service',
    title: 'AI Receptionist vs Answering Service — Why Businesses Are Switching | Glitchtune',
    description: 'Compare Glitchtune vs Answering Service: Answering services miss calls, relay garbled messages, and charge premium rates. An AI receptionist answers every call instantly.',
  },
  {
    path: '/blog',
    title: 'AI Voice Agent Insights & Resources | Glitchtune Blog',
    description: 'Expert analysis on AI voice technology, call automation ROI, and customer experience optimization for modern businesses.',
  },
  {
    path: '/blog/why-businesses-still-lose-customers-after-missed-calls',
    title: 'Why Businesses Still Lose Customers After the First Missed Call | Glitchtune',
    description: "Most businesses never realize how many opportunities disappear between 'we missed your call' and the customer moving on. Here's what's actually happening.",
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

  const outDir = join(distDir, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
}

console.log(`Generated ${routes.length} route HTML files with unique content and meta tags.`);
