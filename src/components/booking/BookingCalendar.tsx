import * as React from "react";
import { Calendar } from "../ui/calendar";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";

interface BookingCalendarProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectDate: (date: Date | undefined) => void;
  onSelectTime: (time: string) => void;
  onConfirm: () => void;
}

const TIME_SLOTS = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

export default function BookingCalendar({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onConfirm,
}: BookingCalendarProps) {
  const today = React.useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const isWeekend = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  // The month grid depends on today's date, so it is drawn in the browser, never in the prerendered HTML
  // (where it would show the month the site was built). The placeholder holds its height meanwhile.
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const disabledMatcher = (date: Date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d < today || isWeekend(d);
  };

  return (
    <Card className="gap-0 p-0 border-line-2 bg-night-1 rounded-none overflow-hidden">
      <CardContent className="relative p-0 md:pr-48">
        <div className="p-3 sm:p-5">
          {mounted ? (
          <Calendar
            mode="single"
            selected={selectedDate ?? undefined}
            onSelect={onSelectDate}
            defaultMonth={selectedDate ?? today}
            disabled={disabledMatcher}
            showOutsideDays={false}
            className="bg-transparent p-0"
            formatters={{
              formatWeekdayName: (date: Date) => {
                return date.toLocaleString("en-US", { weekday: "short" });
              },
            }}
          />
          ) : (
            <div className="min-h-[300px]" aria-hidden="true" />
          )}
        </div>
        <div data-lenis-prevent className="no-scrollbar inset-y-0 right-0 flex max-h-60 w-full scroll-pb-4 flex-col gap-2 overflow-y-auto border-t border-line-2 p-4 md:absolute md:max-h-none md:w-48 md:border-t-0 md:border-l md:border-line-2">
          <div className="grid gap-1.5">
            {TIME_SLOTS.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                onClick={() => onSelectTime(time)}
                className="w-full shadow-none"
              >
                {time}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3 border-t border-line-2 px-4 !py-4 md:flex-row">
        <div className="text-sm text-ink-2">
          {selectedDate && selectedTime ? (
            <>
              You picked{" "}
              <span className="font-medium text-white">
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </span>{" "}
              at <span className="font-medium text-white">{selectedTime}</span>, your local time. Add your details to confirm.
            </>
          ) : (
            <>Select a date and time for your demo.</>
          )}
        </div>
        <Button
          disabled={!selectedDate || !selectedTime}
          className="w-full md:ml-auto md:w-auto"
          onClick={onConfirm}
        >
          Continue
        </Button>
      </CardFooter>
    </Card>
  );
}
