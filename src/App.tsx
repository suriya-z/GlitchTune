import { useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import ScrollReveal from './components/ScrollReveal';
import BackToTop from './components/BackToTop';
import SignalRule from './components/signal/SignalRule';
import TimecodeRail from './components/signal/TimecodeRail';
import RouteCut from './components/signal/RouteCut';

function SectionSkeleton({ height = 'h-96' }: { height?: string }) {
  return (
    <div className={`${height} bg-[#0a0a0a] animate-pulse rounded-lg`} />
  );
}

function PageSkeleton() {
  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="h-8 w-48 bg-[#1a1a1a] animate-pulse rounded" />
        <div className="h-12 w-full bg-[#111] animate-pulse rounded" />
        <div className="h-64 w-full bg-[#0a0a0a] animate-pulse rounded-xl" />
      </div>
    </div>
  );
}

const UseCaseCards = lazy(() => import('./components/UseCaseCards'));
const BookingSection = lazy(() => import('./components/booking/BookingSection'));
const DeploymentJourney = lazy(() => import('./components/DeploymentJourney'));
const Footer = lazy(() => import('./components/Footer'));
const ContactFormModal = lazy(() => import('./components/ContactFormModal'));

const AIVoiceAgentServices = lazy(() => import('./pages/AIVoiceAgentServices'));
const AIPhoneAgent = lazy(() => import('./pages/AIPhoneAgent'));
const AIReceptionist = lazy(() => import('./pages/AIReceptionist'));
const AICallAutomation = lazy(() => import('./pages/AICallAutomation'));
const ConversationalAIServices = lazy(() => import('./pages/ConversationalAIServices'));
const FAQ = lazy(() => import('./pages/FAQ'));
const CompareVoiceAgentsVsCallCenters = lazy(() => import('./pages/CompareVoiceAgentsVsCallCenters'));
const CompareReceptionistVsAnsweringService = lazy(() => import('./pages/CompareReceptionistVsAnsweringService'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogMissedCalls = lazy(() => import('./pages/BlogMissedCalls'));
const Pricing = lazy(() => import('./pages/Pricing'));

function HomePage({ openContact }: { openContact: () => void }) {
  return (
    <div className="px-3 sm:px-4 xl:pl-16">
      <TimecodeRail />
      <div className="border border-[#1f1f1f] rounded-2xl overflow-clip mt-[68px] lg:mt-[76px]">
        <Hero onOpenContact={openContact} />
        <MetricsStrip />
        <Suspense fallback={<SectionSkeleton height="h-[600px]" />}>
          <ScrollReveal delay={100}>
            <UseCaseCards onCtaClick={openContact} />
          </ScrollReveal>
        </Suspense>
        <SignalRule variant="break" left="00:02:12 / Patching" right="Line 01" />
        <Suspense fallback={<SectionSkeleton height="h-[400px]" />}>
          <DeploymentJourney />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-[500px]" />}>
          <ScrollReveal>
            <BookingSection />
          </ScrollReveal>
        </Suspense>
        <SignalRule variant="pulse" left="00:04:12 / Signing off" right="Glitchtune" />
        <Suspense fallback={<SectionSkeleton height="h-[300px]" />}>
          <Footer onCtaClick={openContact} />
        </Suspense>
      </div>
    </div>
  );
}

function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <div className="noise-overlay" />
      <RouteCut />
      <Suspense fallback={<PageSkeleton />}>
        <div key={pathname} className="gt-route">
        <Routes>
          <Route path="/" element={<HomePage openContact={openContact} />} />
          <Route path="/ai-voice-agent-services" element={<AIVoiceAgentServices onCtaClick={openContact} />} />
          <Route path="/ai-phone-agent" element={<AIPhoneAgent onCtaClick={openContact} />} />
          <Route path="/ai-receptionist" element={<AIReceptionist onCtaClick={openContact} />} />
          <Route path="/ai-call-automation" element={<AICallAutomation onCtaClick={openContact} />} />
          <Route path="/conversational-ai-services" element={<ConversationalAIServices onCtaClick={openContact} />} />
          <Route path="/faq" element={<FAQ onCtaClick={openContact} />} />
          <Route path="/pricing" element={<Pricing onCtaClick={openContact} />} />
          <Route path="/compare/ai-voice-agents-vs-call-centers" element={<CompareVoiceAgentsVsCallCenters onCtaClick={openContact} />} />
          <Route path="/compare/ai-receptionist-vs-answering-service" element={<CompareReceptionistVsAnsweringService onCtaClick={openContact} />} />
          <Route path="/blog" element={<Blog onCtaClick={openContact} />} />
          <Route path="/blog/why-businesses-still-lose-customers-after-missed-calls" element={<BlogMissedCalls onCtaClick={openContact} />} />
        </Routes>
        </div>
      </Suspense>
      <BackToTop />
      <Suspense fallback={null}>
        <ContactFormModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      </Suspense>
    </div>
  );
}

export default App;
