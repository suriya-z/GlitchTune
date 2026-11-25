import { useState } from 'react';
import { Clock, Globe, AlignLeft } from 'lucide-react';
import BookingCalendar from './BookingCalendar';
import ConsultationForm from './ConsultationForm';

type Step = 'calendar' | 'form';

export default function BookingSection() {
  const [step, setStep] = useState<Step>('calendar');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offset = new Date().getTimezoneOffset();
  const absH = Math.floor(Math.abs(offset) / 60);
  const absM = Math.abs(offset) % 60;
  const sign = offset <= 0 ? '+' : '-';
  const gmtLabel = `GMT${sign}${String(absH).padStart(2, '0')}:${String(absM).padStart(2, '0')}`;

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date ?? null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = () => {
    if (selectedDate && selectedTime) setStep('form');
  };

  return (
    <section id="booking" className="bg-[#0d0d0d] py-20 lg:py-28 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <p className="gt-kicker text-[#ffb800] mb-5">Reserve the line / 30 minutes</p>
          <h2 className="gt-serif text-white text-[clamp(40px,5.4vw,80px)] leading-[1.0] tracking-[-0.025em] mb-6">
            Book a Free Introduction Call
          </h2>
          <p className="text-[#9a9a9a] text-[17px] leading-[1.6] max-w-md mb-10">
            For businesses who want to save time and make more money by automating lead nurturing with AI agents.
          </p>
          <dl className="border-t border-[#1f1f1f] max-w-md">
            {[
              { icon: Clock, k: 'Duration', v: '30 min' },
              { icon: Globe, k: 'Time zone', v: `${timezone} (${gmtLabel})` },
              { icon: AlignLeft, k: 'Agenda', v: 'A quick introduction to see if you would be a good fit for our solution.' },
            ].map((row) => (
              <div key={row.k} className="grid grid-cols-[110px_1fr] gap-4 py-4 border-b border-[#1f1f1f]">
                <dt className="flex items-center gap-2 gt-kicker text-[#5c5c5c]">
                  <row.icon size={13} className="text-[#ffb800]" />
                  {row.k}
                </dt>
                <dd className="text-[#cfcfcf] text-[14px] leading-[1.5]">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-[#111] border border-[#232323] rounded-sm">
            <div className="flex items-center justify-between px-6 md:px-10 py-4 gt-kicker text-[#5c5c5c]">
              <span>Glitchtune / Introduction call</span>
              <span>{step === 'calendar' ? 'Step 1 of 2' : 'Step 2 of 2'}</span>
            </div>
            <div className="gt-perf" aria-hidden="true" />
            <div className="max-h-[820px] overflow-y-auto p-6 md:p-10 custom-scrollbar">
              {step === 'calendar' && (
                <div key="calendar" className="gt-cut-in">
                  <h3 className="gt-serif text-white text-[28px] leading-[1.2] mb-6">Choose a time on the schedule</h3>
                  <BookingCalendar
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onSelectDate={handleDateSelect}
                    onSelectTime={handleTimeSelect}
                    onConfirm={handleConfirm}
                  />
                </div>
              )}

              {step === 'form' && selectedDate && selectedTime && (
                <div key="form" className="gt-cut-in">
                  <ConsultationForm
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onBack={() => setStep('calendar')}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
