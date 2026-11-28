import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { DayPicker } from "react-day-picker";

import { cn } from "../../lib/utils";
import { buttonVariants } from "./button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  components: userComponents,
  ...props
}: CalendarProps) {
  const defaultClassNames = {
    months: "relative flex flex-col sm:flex-row gap-2",
    month: "w-full",
    month_grid: "w-full border-collapse [&_td]:text-center [&_th]:text-center",
    weekdays: "",
    weeks: "",
    week: "",
    month_caption: "relative mx-10 mb-1 flex h-9 items-center justify-center z-20",
    caption_label: "text-sm font-medium text-white",
    nav: "absolute top-0 flex w-full justify-between z-10",
    button_previous: cn(
      buttonVariants({ variant: "ghost" }),
      "size-8 text-ink-3 hover:text-white p-0",
    ),
    button_next: cn(
      buttonVariants({ variant: "ghost" }),
      "size-8 text-ink-3 hover:text-white p-0",
    ),
    weekday: "h-9 p-0 text-xs font-medium text-ink-3",
    day_button:
      "relative flex h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 lg:h-12 lg:w-12 mx-auto items-center justify-center whitespace-nowrap rounded-none p-0 text-ink-2 outline-offset-2 group-[[data-selected]:not(.range-middle)]:[transition-property:color,background-color,border-radius,box-shadow] group-[[data-selected]:not(.range-middle)]:duration-150 focus:outline-none group-data-[disabled]:pointer-events-none focus-visible:z-10 hover:bg-night-3 group-data-[selected]:bg-white hover:text-white group-data-[selected]:text-black group-data-[selected]:font-semibold group-data-[disabled]:text-moon-dim group-data-[disabled]:line-through group-data-[outside]:text-moon-dim group-data-[outside]:group-data-[selected]:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/40 group-[.range-start:not(.range-end)]:rounded-e-none group-[.range-end:not(.range-start)]:rounded-s-none group-[.range-middle]:rounded-none group-data-[selected]:group-[.range-middle]:bg-night-3 group-data-[selected]:group-[.range-middle]:text-ink-2",
    day: "group h-10 lg:h-14 px-0 text-sm lg:text-base",
    range_start: "range-start",
    range_end: "range-end",
    range_middle: "range-middle",
    today:
      "*:after:pointer-events-none *:after:absolute *:after:bottom-1 *:after:start-1/2 *:after:z-10 *:after:size-[3px] *:after:-translate-x-1/2 *:after:rounded-full *:after:bg-amber [&[data-selected]:not(.range-middle)>*]:after:bg-black [&[data-disabled]>*]:after:bg-line-2 *:after:transition-colors",
    outside: "text-moon-dim data-selected:bg-night-3/50 data-selected:text-ink-3",
    hidden: "invisible",
    week_number: "h-10 p-0 text-xs font-medium text-ink-3",
  };

  const mergedClassNames: typeof defaultClassNames = Object.keys(defaultClassNames).reduce(
    (acc, key) => ({
      ...acc,
      [key]: classNames?.[key as keyof typeof classNames]
        ? cn(
            defaultClassNames[key as keyof typeof defaultClassNames],
            classNames[key as keyof typeof classNames],
          )
        : defaultClassNames[key as keyof typeof defaultClassNames],
    }),
    {} as typeof defaultClassNames,
  );

  const defaultComponents = {
    Chevron: (props: { orientation?: string; className?: string }) => {
      if (props.orientation === "left") {
        return <ChevronLeft size={16} strokeWidth={2} className={props.className} aria-hidden="true" />;
      }
      return <ChevronRight size={16} strokeWidth={2} className={props.className} aria-hidden="true" />;
    },
  };

  const mergedComponents = {
    ...defaultComponents,
    ...userComponents,
  };

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("w-full", className)}
      classNames={mergedClassNames}
      components={mergedComponents}
      labels={{
        // the day number first, so the spoken name starts with what the button shows
        labelDayButton: (date, modifiers) => {
          const long = date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
          const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
          return `${date.getDate()} ${long}, ${weekday}${modifiers.today ? ", today" : ""}${modifiers.selected ? ", selected" : ""}`;
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
