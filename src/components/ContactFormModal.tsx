import { useState, useEffect } from 'react';
import { X, Send, Loader2, CheckCircle, Headphones, Globe, ShoppingCart, Heart, Gamepad2, Hotel, Users, Truck } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const useCaseOptions = [
  { value: 'customer-service', label: 'Customer Service', icon: Headphones },
  { value: 'sales', label: 'Sales & Outreach', icon: ShoppingCart },
  { value: 'healthcare', label: 'Healthcare', icon: Heart },
  { value: 'gaming', label: 'Gaming NPCs', icon: Gamepad2 },
  { value: 'hospitality', label: 'Hospitality', icon: Hotel },
  { value: 'localization', label: 'Localization', icon: Globe },
  { value: 'recruiting', label: 'Recruiting', icon: Users },
  { value: 'logistics', label: 'Logistics', icon: Truck },
];

const companySizes = [
  '1-10 employees',
  '11-50 employees',
  '51-200 employees',
  '201-1000 employees',
  '1000+ employees',
];

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [useCase, setUseCase] = useState('');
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
    setCompanySize('');
    setUseCase('');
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

    const { error } = await supabase.from('leads').insert({
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || null,
      company_name: companyName.trim(),
      company_size: companySize || null,
      use_case: useCase || null,
      message: message.trim() || null,
    });

    if (error) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 3000);
    } else {
      setFormState('success');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl shadow-2xl">
        <div className="sticky top-0 z-10 bg-[#0d0d0d] border-b border-[#1a1a1a] px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-white text-3xl" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 400 }}>
              Let's talk
            </h2>
            <p className="text-[#808080] text-sm mt-0.5">Tell us about your project</p>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-[#111111] border border-[#222] flex items-center justify-center text-[#999] hover:text-white hover:border-[#555] transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {formState === 'success' ? (
          <div className="px-6 py-16 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#ffb800]/10 border border-[#ffb800]/30 flex items-center justify-center mb-6">
              <CheckCircle size={32} className="text-[#ffb800]" />
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">We'll be in touch</h3>
            <p className="text-[#999] text-sm max-w-sm leading-relaxed">
              Our team will review your details and reach out within 24 hours to discuss how GlitchTune can help.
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
                <label className="block text-[#ccc] text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Smith"
                  className="w-full bg-[#111111] border border-[#222] rounded-lg px-4 py-3 text-white text-sm placeholder-[#555] outline-none focus:border-[#ffb800] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#ccc] text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  className="w-full bg-[#111111] border border-[#222] rounded-lg px-4 py-3 text-white text-sm placeholder-[#555] outline-none focus:border-[#ffb800] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#ccc] text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-[#111111] border border-[#222] rounded-lg px-4 py-3 text-white text-sm placeholder-[#555] outline-none focus:border-[#ffb800] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#ccc] text-xs font-medium mb-1.5 uppercase tracking-wider">
                  Company *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Inc."
                  className="w-full bg-[#111111] border border-[#222] rounded-lg px-4 py-3 text-white text-sm placeholder-[#555] outline-none focus:border-[#ffb800] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#ccc] text-xs font-medium mb-1.5 uppercase tracking-wider">
                Company Size
              </label>
              <select
                value={companySize}
                onChange={(e) => setCompanySize(e.target.value)}
                className="w-full bg-[#111111] border border-[#222] rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-[#ffb800] transition-colors appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
              >
                <option value="" className="bg-[#111111]">Select size...</option>
                {companySizes.map((size) => (
                  <option key={size} value={size} className="bg-[#111111]">{size}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#ccc] text-xs font-medium mb-2.5 uppercase tracking-wider">
                Use Case
              </label>
              <div className="grid grid-cols-2 gap-2">
                {useCaseOptions.map((uc) => {
                  const Icon = uc.icon;
                  const isSelected = useCase === uc.value;
                  return (
                    <button
                      key={uc.value}
                      type="button"
                      onClick={() => setUseCase(isSelected ? '' : uc.value)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm text-left transition-all ${
                        isSelected
                          ? 'border-[#ffb800]/50 bg-[#ffb800]/8 text-white'
                          : 'border-[#222] bg-[#111111] text-[#999] hover:border-[#555] hover:text-white'
                      }`}
                    >
                      <Icon size={14} className={isSelected ? 'text-[#ffb800]' : 'text-[#666]'} />
                      {uc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[#ccc] text-xs font-medium mb-1.5 uppercase tracking-wider">
                Tell us more
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are you looking to build? Any specific requirements?"
                rows={3}
                className="w-full bg-[#111111] border border-[#222] rounded-lg px-4 py-3 text-white text-sm placeholder-[#555] outline-none focus:border-[#ffb800] transition-colors resize-none"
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
                  Get in Touch
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
