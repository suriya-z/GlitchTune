import { useState } from 'react';
import { ArrowLeft, Clock, Calendar, Globe, AlignLeft, Loader2, CheckCircle, Send } from 'lucide-react';
import { insertRow } from '../../lib/supabase';
import { track } from '../../lib/analytics';

interface ConsultationFormProps {
  selectedDate: Date;
  selectedTime: string;
  onBack: () => void;
}

const inputClass =
  'w-full bg-night-1 border border-line rounded-none px-5 py-3.5 text-white text-base placeholder-ink-3 outline-none focus:border-amber transition-colors';
const labelClass = 'block text-ink-2 text-sm font-medium mb-2 uppercase tracking-wider';
const textareaClass =
  'w-full bg-night-1 border border-line rounded-none px-5 py-3.5 text-white text-base placeholder-ink-3 outline-none focus:border-amber transition-colors resize-none';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function ConsultationForm({ selectedDate, selectedTime, onBack }: ConsultationFormProps) {
  const [formState, setFormState] = useState<FormState>('idle');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState('');
  const [businessOverview, setBusinessOverview] = useState('');
  const [leadsPerMonth, setLeadsPerMonth] = useState('');
  const [currentCrm, setCurrentCrm] = useState('');
  const [aiVoiceGoals, setAiVoiceGoals] = useState('');
  const [idealOutcome, setIdealOutcome] = useState('');

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offset = new Date().getTimezoneOffset();
  const absH = Math.floor(Math.abs(offset) / 60);
  const absM = Math.abs(offset) % 60;
  const sign = offset <= 0 ? '+' : '-';
  const gmtLabel = `GMT${sign}${String(absH).padStart(2, '0')}:${String(absM).padStart(2, '0')}`;

  const dateLabel = selectedDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const endHour = (() => {
    const match = selectedTime.match(/^(\d+):(\d+)\s*(AM|PM)$/i);
    if (!match) return '';
    let h = parseInt(match[1]);
    const m = parseInt(match[2]);
    const period = match[3].toUpperCase();
    if (period === 'PM' && h !== 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;
    const totalMin = h * 60 + m + 30;
    let endH = Math.floor(totalMin / 60) % 24;
    const endM = totalMin % 60;
    const endPeriod = endH >= 12 ? 'PM' : 'AM';
    if (endH > 12) endH -= 12;
    if (endH === 0) endH = 12;
    return `${endH}:${String(endM).padStart(2, '0')} ${endPeriod}`;
  })();

  const isValid =
    fullName.trim() &&
    email.trim() &&
    businessName.trim() &&
    phone.trim() &&
    industry.trim() &&
    businessOverview.trim() &&
    leadsPerMonth.trim() &&
    currentCrm.trim() &&
    aiVoiceGoals.trim() &&
    idealOutcome.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setFormState('submitting');

    const { error } = await insertRow('consultation_bookings', {
      full_name: fullName.trim(),
      email: email.trim(),
      business_name: businessName.trim(),
      phone: phone.trim(),
      industry: industry.trim(),
      business_overview: businessOverview.trim(),
      leads_per_month: leadsPerMonth.trim(),
      current_crm: currentCrm.trim(),
      ai_voice_goals: aiVoiceGoals.trim(),
      ideal_outcome: idealOutcome.trim(),
      // the day the visitor picked, in their own time zone: toISOString() would shift it to the UTC day
      selected_date: [selectedDate.getFullYear(), selectedDate.getMonth() + 1, selectedDate.getDate()]
        .map((n) => String(n).padStart(2, '0'))
        .join('-'),
      selected_time: selectedTime,
      timezone,
    });

    if (error) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 3000);
    } else {
      setFormState('success');
      track('generate_lead', { form: 'booking' });
    }
  };

  if (formState === 'success') {
    return (
      <div className="py-16 flex flex-col items-center text-center px-6">
        <div className="w-16 h-16 rounded-full bg-amber/10 border border-amber/30 flex items-center justify-center mb-6">
          <CheckCircle size={32} className="text-amber" />
        </div>
        <h3 className="text-white text-xl font-semibold mb-2">You're all set!</h3>
        <p className="text-ink-2 text-sm max-w-sm leading-relaxed">
          Your demo is requested for {dateLabel} at {selectedTime}. We will email you within one business day to confirm.
        </p>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-ink-2 hover:text-white text-sm mb-5 transition-colors"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <h3 className="text-white text-2xl font-semibold mb-2">Your demo</h3>

      <div className="border border-line rounded-none p-6 my-6 space-y-4">
        <div className="flex items-center gap-3 text-ink-2 text-base">
          <Clock size={18} className="text-ink-3 shrink-0" />
          30 min
        </div>
        <div className="flex items-center gap-3 text-ink-2 text-base">
          <Calendar size={18} className="text-ink-3 shrink-0" />
          {selectedTime} - {endHour}, {dateLabel}
        </div>
        <div className="flex items-center gap-3 text-ink-2 text-base">
          <Globe size={18} className="text-ink-3 shrink-0" />
          {timezone} ({gmtLabel})
        </div>
        <div className="flex items-start gap-3 text-ink-2 text-base">
          <AlignLeft size={18} className="text-ink-3 shrink-0 mt-0.5" />
          <span>
            <strong className="text-ink-2">A 30-minute call about your phone line. No preparation needed.</strong>
            <br />
            <span className="text-sm text-ink-3">This is just a quick introduction to see if you would be a good fit for our solution.</span>
          </span>
        </div>
      </div>

      <h4 className="text-white text-lg font-semibold mb-5">Enter Details</h4>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Smith" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Email *</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Name Of Business *</label>
          <input type="text" required value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Acme Inc." className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Phone *</label>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>What Industry Are You In? *</label>
          <input type="text" required value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g. Real Estate, Healthcare, SaaS" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Give Me A Quick Overview Of Your Business *</label>
          <textarea required rows={3} value={businessOverview} onChange={(e) => setBusinessOverview(e.target.value)} placeholder="What does your business do?" className={textareaClass} />
        </div>

        <div>
          <label className={labelClass}>How Many Leads Do You Generate/Manage Per Month? *</label>
          <input type="text" required value={leadsPerMonth} onChange={(e) => setLeadsPerMonth(e.target.value)} placeholder="e.g. 100-500" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>What CRM Or System Do You Currently Use To Manage Your Leads? *</label>
          <input type="text" required value={currentCrm} onChange={(e) => setCurrentCrm(e.target.value)} placeholder="e.g. HubSpot, Salesforce, GoHighLevel" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Describe What You're Hoping To Build With AI Voice *</label>
          <textarea required rows={3} value={aiVoiceGoals} onChange={(e) => setAiVoiceGoals(e.target.value)} placeholder="What would your ideal AI voice agent do?" className={textareaClass} />
        </div>

        <div>
          <label className={labelClass}>What Would Be Your Ideal Outcome By The End Of This Call? *</label>
          <textarea required rows={2} value={idealOutcome} onChange={(e) => setIdealOutcome(e.target.value)} placeholder="What do you want to walk away with?" className={textareaClass} />
        </div>

        {formState === 'error' && (
          <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
        )}

        <button
          type="submit"
          disabled={formState === 'submitting' || !isValid}
          className="w-full flex items-center justify-center gap-2.5 bg-white text-black py-4 rounded-full font-medium text-base hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {formState === 'submitting' ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Booking...
            </>
          ) : (
            <>
              <Send size={14} />
              Confirm my demo
            </>
          )}
        </button>

        <p className="text-ink-3 text-xs leading-relaxed text-center pt-3">
          By submitting this form, you agree to receive text messages and phone calls from Glitchtune, which may include automated, pre-recorded, or AI voice communications for marketing purposes. You can opt out at any time by replying STOP to texts or requesting removal during calls.
        </p>
        <div className="flex items-center justify-center gap-3 text-[11px]">
          <a href="/privacy" className="text-ink-3 hover:text-ink-2 underline underline-offset-2 transition-colors">Privacy Policy</a>
          <span className="text-moon-dim">|</span>
          <a href="/terms" className="text-ink-3 hover:text-ink-2 underline underline-offset-2 transition-colors">Terms of Use</a>
        </div>
      </form>
    </div>
  );
}
