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
      "size-8 text-[#666] hover:text-white p-0",
    ),
    button_next: cn(
      buttonVariants({ variant: "ghost" }),
      "size-8 text-[#666] hover:text-white p-0",
    ),
    weekday: "h-9 p-0 text-xs font-medium text-[#666]",
    day_button:
      "relative flex h-10 w-10 mx-auto items-center justify-center whitespace-nowrap rounded-lg p-0 text-[#ccc] outline-offset-2 group-[[data-selected]:not(.range-middle)]:[transition-property:color,background-color,border-radius,box-shadow] group-[[data-selected]:not(.range-middle)]:duration-150 focus:outline-none group-data-[disabled]:pointer-events-none focus-visible:z-10 hover:bg-[#333] group-data-[selected]:bg-white hover:text-white group-data-[selected]:text-black group-data-[selected]:font-semibold group-data-[disabled]:text-[#444] group-data-[disabled]:line-through group-data-[outside]:text-[#444] group-data-[outside]:group-data-[selected]:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/40 group-[.range-start:not(.range-end)]:rounded-e-none group-[.range-end:not(.range-start)]:rounded-s-none group-[.range-middle]:rounded-none group-data-[selected]:group-[.range-middle]:bg-[#333] group-data-[selected]:group-[.range-middle]:text-[#ccc]",
    day: "group h-10 px-0 text-sm",
    range_start: "range-start",
    range_end: "range-end",
    range_middle: "range-middle",
    today:
      "*:after:pointer-events-none *:after:absolute *:after:bottom-1 *:after:start-1/2 *:after:z-10 *:after:size-[3px] *:after:-translate-x-1/2 *:after:rounded-full *:after:bg-[#ffb800] [&[data-selected]:not(.range-middle)>*]:after:bg-black [&[data-disabled]>*]:after:bg-[#444] *:after:transition-colors",
    outside: "text-[#444] data-selected:bg-[#333]/50 data-selected:text-[#666]",
    hidden: "invisible",
    week_number: "h-10 p-0 text-xs font-medium text-[#666]",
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
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
