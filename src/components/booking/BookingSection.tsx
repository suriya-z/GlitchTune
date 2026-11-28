import { useState } from 'react';
import BookingCalendar from './BookingCalendar';
import ConsultationForm from './ConsultationForm';

type Step = 'calendar' | 'form';

/** The booking widget: pick a date and time, then leave your details. The heading sits in the page section. */
export default function BookingSection() {
  const [step, setStep] = useState<Step>('calendar');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date ?? null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = () => {
    if (selectedDate && selectedTime) setStep('form');
  };

  if (step === 'form' && selectedDate && selectedTime) {
    return (
      <div data-lenis-prevent className="custom-scrollbar max-h-[min(640px,calc(100svh-230px))] overflow-y-auto border border-line-2 bg-night-1 rounded-none p-5 md:p-8">
        <ConsultationForm selectedDate={selectedDate} selectedTime={selectedTime} onBack={() => setStep('calendar')} />
      </div>
    );
  }

  return (
    <BookingCalendar
      selectedDate={selectedDate}
      selectedTime={selectedTime}
      onSelectDate={handleDateSelect}
      onSelectTime={handleTimeSelect}
      onConfirm={handleConfirm}
    />
  );
}
