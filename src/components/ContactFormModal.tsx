import { useState, useEffect } from 'react';
import { X, Send, Loader2, CheckCircle } from 'lucide-react';
import { insertRow } from '../lib/supabase';
import { discoverySource, landingPage, track } from '../lib/analytics';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// The request for a free test agent. The answers that qualify a lead (trade, what answers the phone today, how
// they found us) travel in the message column, so the leads table needs no new columns.
const trades = [
  'Plumbing',
  'HVAC',
  'Electrical or other home services',
  'Law firm',
  'Real estate or property management',
  'Dental or medical practice',
  'Auto repair',
  'Other',
];

const answeredBy = [
  'Voicemail',
  'Me or my staff, when we can',
  'A human answering service',
  'Another AI tool',
  'Nobody after hours',
];

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [trade, setTrade] = useState('');
  const [today, setToday] = useState('');
  const [heard, setHeard] = useState('');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState<FormState>('idle');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setCompanyName('');
    setTrade('');
    setToday('');
    setHeard('');
    setMessage('');
    setFormState('idle');
  };

  const handleClose = () => {
    if (formState === 'submitting') return;
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !companyName.trim()) return;

    setFormState('submitting');

    const page = window.location.pathname;
    const details = [
      'Request: free test agent',
      trade && `Trade: ${trade}`,
      today && `Calls answered today by: ${today}`,
      heard.trim() && `Heard about us: ${heard.trim()}`,
      landingPage && landingPage !== page && `Landing page: ${landingPage}`,
      discoverySource && `Discovery source: ${discoverySource}`,
      `Page: ${page}`,
      message.trim() && `Notes: ${message.trim()}`,
    ].filter(Boolean);

    const { error } = await insertRow('leads', {
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || null,
      company_name: companyName.trim(),
      company_size: null,
      use_case: null,
      message: details.join('\n'),
    });

    if (error) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 3000);
    } else {
      setFormState('success');
      track('generate_lead', { form: 'test_agent', page, trade: trade || 'not given' });
    }
  };

  if (!isOpen) return null;

  return (
    <div data-lenis-prevent className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-night-0 border border-line rounded-none shadow-2xl">
        <div className="sticky top-0 z-10 bg-night-0 border-b border-line px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-white text-xl font-semibold">
              Get a free test agent
            </h2>
            <p className="text-ink-2 text-sm mt-0.5">Built for your calls. You pay nothing until you decide to go ahead.</p>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="w-11 h-11 rounded-full bg-night-1 border border-line flex items-center justify-center text-ink-2 hover:text-white hover:border-moon-dim transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {formState === 'success' ? (
          <div className="px-6 py-16 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-amber/10 border border-amber/30 flex items-center justify-center mb-6">
              <CheckCircle size={32} className="text-amber" />
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">We'll be in touch</h3>
            <p className="text-ink-2 text-sm max-w-sm leading-relaxed">
              We will review your details and reach out within 24 hours to set up a short call about your phone line. Your test agent is built after that call.
            </p>
            <button
              onClick={handleClose}
              className="mt-8 px-8 py-3 bg-white text-black rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Smith"
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm placeholder-ink-3 outline-none focus:border-amber transition-colors"
                />
              </div>
              <div>
                <label className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm placeholder-ink-3 outline-none focus:border-amber transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm placeholder-ink-3 outline-none focus:border-amber transition-colors"
                />
              </div>
              <div>
                <label className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Business *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your business name"
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm placeholder-ink-3 outline-none focus:border-amber transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ta-trade" className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Your trade
                </label>
                <select
                  id="ta-trade"
                  value={trade}
                  onChange={(e) => setTrade(e.target.value)}
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm outline-none focus:border-amber transition-colors appearance-none"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                >
                  <option value="" className="bg-night-1">Select...</option>
                  {trades.map((t) => (
                    <option key={t} value={t} className="bg-night-1">{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ta-today" className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Who answers your calls today
                </label>
                <select
                  id="ta-today"
                  value={today}
                  onChange={(e) => setToday(e.target.value)}
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm outline-none focus:border-amber transition-colors appearance-none"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                >
                  <option value="" className="bg-night-1">Select...</option>
                  {answeredBy.map((t) => (
                    <option key={t} value={t} className="bg-night-1">{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="ta-heard" className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                How did you hear about us
              </label>
              <input
                id="ta-heard"
                type="text"
                value={heard}
                onChange={(e) => setHeard(e.target.value)}
                placeholder="Google, ChatGPT, YouTube, a friend..."
                className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm placeholder-ink-3 outline-none focus:border-amber transition-colors"
              />
            </div>

            <div>
              <label htmlFor="ta-notes" className="block text-ink-2 text-xs font-medium mb-1.5 uppercase tracking-wider">
                Which calls should the agent take
              </label>
              <textarea
                id="ta-notes"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Which calls, roughly how many minutes a month, what software and who takes urgent transfers?"
                rows={3}
                className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-sm placeholder-ink-3 outline-none focus:border-amber transition-colors resize-none"
              />
            </div>

            {formState === 'error' && (
              <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
            )}

            <button
              type="submit"
              disabled={formState === 'submitting' || !fullName.trim() || !email.trim() || !companyName.trim()}
              className="w-full flex items-center justify-center gap-2 bg-white text-black py-3.5 rounded-full font-medium text-sm hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formState === 'submitting' ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Request my free test agent
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
