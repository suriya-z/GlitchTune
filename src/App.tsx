import { useCallback, useState, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import SiteNav from './components/SiteNav';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { Engine, PageReady } from './engine/react';
import { page } from './routes';
import { solutionLinks } from './data/solutionLinks';
import { track } from './lib/analytics';

const ContactFormModal = lazy(() => import('./components/ContactFormModal'));

const AIVoiceAgentServices = page('/ai-voice-agent-services', () => import('./pages/AIVoiceAgentServices'));
const AIPhoneAgent = page('/ai-phone-agent', () => import('./pages/AIPhoneAgent'));
const AIReceptionist = page('/ai-receptionist', () => import('./pages/AIReceptionist'));
const AICallAutomation = page('/ai-call-automation', () => import('./pages/AICallAutomation'));
const ConversationalAIServices = page('/conversational-ai-services', () => import('./pages/ConversationalAIServices'));
const FAQ = page('/faq', () => import('./pages/FAQ'));
const CompareVoiceAgentsVsCallCenters = page('/compare/ai-voice-agents-vs-call-centers', () => import('./pages/CompareVoiceAgentsVsCallCenters'));
const CompareReceptionistVsAnsweringService = page('/compare/ai-receptionist-vs-answering-service', () => import('./pages/CompareReceptionistVsAnsweringService'));
const Blog = page('/blog', () => import('./pages/Blog'));
const BlogMissedCalls = page('/blog/why-businesses-still-lose-customers-after-missed-calls', () => import('./pages/BlogMissedCalls'));
const BlogSmallBusinessGuide = page('/blog/ai-phone-agent-for-small-business', () => import('./pages/BlogSmallBusinessGuide'));
const Pricing = page('/pricing', () => import('./pages/Pricing'));
const Solutions = page('/solutions', () => import('./pages/Solutions'));
const About = page('/about', () => import('./pages/About'));
const Security = page('/security', () => import('./pages/Security'));
const Privacy = page('/privacy', () => import('./pages/Privacy'));
const Terms = page('/terms', () => import('./pages/Terms'));
const HowWeWork = page('/how-it-works', () => import('./pages/HowWeWork'));
const ProofOfFit = page('/proof-of-fit', () => import('./pages/ProofOfFit'));
const Reliability = page('/reliability', () => import('./pages/Reliability'));
const Integrations = page('/integrations', () => import('./pages/Integrations'));
const Languages = page('/languages', () => import('./pages/Languages'));
const Compliance = page('/compliance', () => import('./pages/Compliance'));
const SampleReport = page('/sample-report', () => import('./pages/SampleReport'));
const MysteryCallAudit = page('/mystery-call-audit', () => import('./pages/MysteryCallAudit'));
const Partners = page('/partners', () => import('./pages/Partners'));
const Demo = page('/demo', () => import('./pages/Demo'));
const CompareBuildVsBuy = page('/compare/build-vs-buy-ai-receptionist', () => import('./pages/CompareBuildVsBuy'));
const MissedCallCalculator = page('/tools/missed-call-calculator', () => import('./pages/MissedCallCalculator'));
// every solution is the same page, found by its address
const solutionPages = solutionLinks.map((s) => ({ path: s.path, Page: page(s.path, () => import('./pages/Solution')) }));
const NotFound = lazy(() => import('./pages/NotFound'));

/** A page, its footer, and the signal to the motion engine that both are in the DOM. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer />
      <PageReady />
    </>
  );
}

/** An inner page: Tailwind markup, kept inside its own `.tw` island under the shared nav. */
function Inner({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <main className="tw gt-inner" id="main" tabIndex={-1} data-theme="night">
        {children}
      </main>
    </Shell>
  );
}

function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => {
    track('contact_open', { page: window.location.pathname });
    setContactOpen(true);
  }, []);
  const home = (
    <Shell>
      <HomePage />
    </Shell>
  );

  return (
    <>
      <Engine />
      {/* the ground: one fixed layer whose colour travels between chapters */}
      <div id="ground" aria-hidden="true" />
      <SiteNav />
      <Suspense fallback={<div className="wait" />}>
        <Routes>
          <Route path="/" element={home} />
          {/* a static host may serve the home page under its file name */}
          <Route path="/index.html" element={home} />
          <Route path="/ai-voice-agent-services" element={<Inner><AIVoiceAgentServices onCtaClick={openContact} /></Inner>} />
          <Route path="/ai-phone-agent" element={<Inner><AIPhoneAgent onCtaClick={openContact} /></Inner>} />
          <Route path="/ai-receptionist" element={<Inner><AIReceptionist onCtaClick={openContact} /></Inner>} />
          <Route path="/ai-call-automation" element={<Inner><AICallAutomation onCtaClick={openContact} /></Inner>} />
          <Route path="/conversational-ai-services" element={<Inner><ConversationalAIServices onCtaClick={openContact} /></Inner>} />
          <Route path="/faq" element={<Inner><FAQ onCtaClick={openContact} /></Inner>} />
          <Route path="/pricing" element={<Inner><Pricing onCtaClick={openContact} /></Inner>} />
          <Route path="/compare/ai-voice-agents-vs-call-centers" element={<Inner><CompareVoiceAgentsVsCallCenters onCtaClick={openContact} /></Inner>} />
          <Route path="/compare/ai-receptionist-vs-answering-service" element={<Inner><CompareReceptionistVsAnsweringService onCtaClick={openContact} /></Inner>} />
          <Route path="/blog" element={<Inner><Blog onCtaClick={openContact} /></Inner>} />
          <Route path="/blog/why-businesses-still-lose-customers-after-missed-calls" element={<Inner><BlogMissedCalls onCtaClick={openContact} /></Inner>} />
          <Route path="/blog/ai-phone-agent-for-small-business" element={<Inner><BlogSmallBusinessGuide onCtaClick={openContact} /></Inner>} />
          <Route path="/solutions" element={<Shell><Solutions onCtaClick={openContact} /></Shell>} />
          <Route path="/about" element={<Inner><About onCtaClick={openContact} /></Inner>} />
          <Route path="/security" element={<Inner><Security onCtaClick={openContact} /></Inner>} />
          <Route path="/privacy" element={<Inner><Privacy onCtaClick={openContact} /></Inner>} />
          <Route path="/terms" element={<Inner><Terms onCtaClick={openContact} /></Inner>} />
          <Route path="/tools/missed-call-calculator" element={<Inner><MissedCallCalculator onCtaClick={openContact} /></Inner>} />
          <Route path="/how-it-works" element={<Inner><HowWeWork onCtaClick={openContact} /></Inner>} />
          <Route path="/proof-of-fit" element={<Inner><ProofOfFit onCtaClick={openContact} /></Inner>} />
          <Route path="/reliability" element={<Inner><Reliability onCtaClick={openContact} /></Inner>} />
          <Route path="/integrations" element={<Inner><Integrations onCtaClick={openContact} /></Inner>} />
          <Route path="/languages" element={<Inner><Languages onCtaClick={openContact} /></Inner>} />
          <Route path="/compliance" element={<Inner><Compliance onCtaClick={openContact} /></Inner>} />
          <Route path="/sample-report" element={<Inner><SampleReport onCtaClick={openContact} /></Inner>} />
          <Route path="/mystery-call-audit" element={<Inner><MysteryCallAudit onCtaClick={openContact} /></Inner>} />
          <Route path="/partners" element={<Inner><Partners onCtaClick={openContact} /></Inner>} />
          <Route path="/demo" element={<Inner><Demo onCtaClick={openContact} /></Inner>} />
          <Route path="/compare/build-vs-buy-ai-receptionist" element={<Inner><CompareBuildVsBuy onCtaClick={openContact} /></Inner>} />
          {solutionPages.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Shell><Page onCtaClick={openContact} /></Shell>} />
          ))}
          <Route path="*" element={<Shell><NotFound /></Shell>} />
        </Routes>
      </Suspense>
      {/* the retune between pages */}
      <div id="curtain" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <div className="curtain__bar" key={i} />
        ))}
      </div>
      {contactOpen && (
        <Suspense fallback={null}>
          <div className="tw">
            <ContactFormModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
          </div>
        </Suspense>
      )}
    </>
  );
}

export default App;
