"use client";

import { X } from "lucide-react";
import { UiIcons } from "../icons";
import { useCalendarModal } from "@/store/calendarModalStore";
import { cn } from "@/lib/utils";
import {
  DayButtonProps,
  DayPicker,
  getDefaultClassNames,
  useDayPicker,
} from "react-day-picker";
import "react-day-picker/style.css";
import { useEffect, useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

export function Calendar() {
  const { close, isOpen } = useCalendarModal();
  const [selected, setSelected] = useState<Date>();
  const defaultClassNames = getDefaultClassNames();

  useLockBodyScroll(isOpen);

  return (
    <aside
      aria-label="calendar"
      className={cn(
        " bg-[#0D0D0D] text-white  flex flex-col fixed max-w-[25rem] w-full transition-transform ease-out duration-300 min-h-[calc(100vh_-_4.5rem)] top-[4.5rem] right-0 z-50",
        isOpen ? "translate-0" : "translate-x-full"
      )}
    >
      <div className="bg-[#171717] px-5 py-5 h-[3.12rem] flex items-center justify-between">
        <button className="inline-flex transition-opacity hover:opacity-70 items-center font-semibold gap-x-2">
          <UiIcons.ArrowLeft />
          Calendar
        </button>
        <button
          onClick={close}
          className="p-1 rounded-lg active:scale-95 transition-all hover:bg-neutral-700"
        >
          <X />
        </button>
      </div>
      {/* main clendar */}

      <div className="  py-5 flex  flex-1 overflow-y-auto  max-h-[30rem]">
        <ScrollArea className="flex-1 w-full px-5 ">
          <DayPicker
            animate
            navLayout="around"
            showOutsideDays
            mode="single"
            selected={selected}
            onSelect={setSelected}
            components={{
              NextMonthButton(props) {
                return (
                  <button {...props}>
                    <ArrowRight />
                  </button>
                );
              },
              PreviousMonthButton: (props) => (
                <button {...props}>
                  <ArrowLeft />
                </button>
              ),
              DayButton: TodayBadgeDayButton,
            }}
            classNames={{
              caption_label: "text-base  mt-2 top-5",
              button_previous: `${defaultClassNames.button_previous} !z-30 !left-[2rem]`,
              button_next: `${defaultClassNames.button_next} !right-[2rem]`,
              day: "h-[91.1px] w-[50.1px] align-top text-[9.94px] border border-[#242424]",
              selected: `${defaultClassNames.selected} `,

              weekday:
                "border border-[#242424] font-normal text-[#969696] text-[7.58px] h-[20.32px]",
            }}
          />
        </ScrollArea>
      </div>
    </aside>
  );
}

const ArrowLeft = () => (
  <svg
    width="8"
    height="14"
    viewBox="0 0 8 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.98023 0.320725L2.77023 3.53072L0.800234 5.49072C-0.0297656 6.32072 -0.0297656 7.67072 0.800234 8.50072L5.98023 13.6807C6.66023 14.3607 7.82023 13.8707 7.82023 12.9207V7.31073V1.08072C7.82023 0.120725 6.66023 -0.359275 5.98023 0.320725Z"
      fill="#98A2B3"
    />
  </svg>
);

const ArrowRight = () => (
  <svg
    width="8"
    height="14"
    viewBox="0 0 8 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.19969 5.48993L5.22969 3.51993L2.01969 0.309927C1.33969 -0.360073 0.179688 0.119927 0.179688 1.07993V7.30993V12.9199C0.179688 13.8799 1.33969 14.3599 2.01969 13.6799L7.19969 8.49993C8.02969 7.67993 8.02969 6.31993 7.19969 5.48993Z"
      fill="#98A2B3"
    />
  </svg>
);

function TodayBadgeDayButton(props: DayButtonProps) {
  const { day, modifiers, className, ...buttonProps } = props;
  const { formatters } = useDayPicker();

  const dayLabel = formatters.formatDay(day.date);
  const merged = [className, "relative flex items-center justify-center"]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={merged} {...buttonProps}>
      {modifiers.today ? (
        <span className="inline-flex items-center justify-center h-[16px] w-[28px] rounded-[200px] bg-[#2525E6] text-white text-xs">
          {dayLabel}
        </span>
      ) : (
        dayLabel
      )}
    </button>
  );
}
