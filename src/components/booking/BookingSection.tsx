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
    <section id="booking" className="bg-[#0d0d0d] pt-10 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h2
          className="text-white text-4xl md:text-6xl leading-tight mb-6 text-center italic"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
        >
          Book a Free Introduction Call
        </h2>
        <p className="text-[#999] text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed text-center">
          For businesses who want to save time and make more money by automating lead nurturing with AI agents.
        </p>

        <div className="max-w-3xl mx-auto bg-[#111111] border border-[#1a1a1a] rounded-2xl overflow-hidden shadow-2xl">
          <div className="max-h-[750px] overflow-y-auto p-8 md:p-12 custom-scrollbar">
            {step === 'calendar' && (
              <div>
                <h3 className="text-white text-2xl font-semibold mb-3">Glitchtune - Introduction Call</h3>

                <div className="border border-[#1a1a1a] rounded-xl p-6 my-6 space-y-4">
                  <div className="flex items-center gap-3 text-[#999] text-base">
                    <Clock size={18} className="text-[#666] shrink-0" />
                    30 min
                  </div>
                  <div className="flex items-center gap-3 text-[#999] text-base">
                    <Globe size={18} className="text-[#666] shrink-0" />
                    {timezone} ({gmtLabel})
                  </div>
                  <div className="flex items-start gap-3 text-[#999] text-base">
                    <AlignLeft size={18} className="text-[#666] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#ccc]">For Businesses Who Want To Save Time & Make More Money By Automating Lead Nurturing With AI Agents.</strong>
                      <br />
                      <span className="text-sm text-[#777]">This is just a quick introduction to see if you would be a good fit for our solution.</span>
                    </span>
                  </div>
                </div>

                <div className="border-t border-[#1a1a1a] pt-6 mt-6">
                  <BookingCalendar
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onSelectDate={handleDateSelect}
                    onSelectTime={handleTimeSelect}
                    onConfirm={handleConfirm}
                  />
                </div>

                <div className="border-t border-[#1a1a1a] pt-5 mt-6">
                  <div className="flex items-center gap-2.5 text-[#999] text-sm">
                    <Globe size={16} className="text-[#666]" />
                    {gmtLabel} {timezone} ({gmtLabel})
                  </div>
                </div>
              </div>
            )}

            {step === 'form' && selectedDate && selectedTime && (
              <ConsultationForm
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onBack={() => setStep('calendar')}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
