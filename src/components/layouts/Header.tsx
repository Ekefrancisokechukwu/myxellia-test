"use client";

import Link from "next/link";
import { UiIcons } from "../icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { useBudgetModal, useCalendarModal } from "@/store";
import { cn } from "@/lib/utils";

const iconBtnClass =
  "p-1 inline-flex items-center  [&_svg:not([class*='size-'])]:sm:size-[28px]  [&_svg:not([class*='size-'])]:size-5.5 justify-center disabled:opacity-60  disabled:cursor-default rounded-lg transition-all duration-300 hover:bg-neutral-700";

export default function Header() {
  const openModal = useBudgetModal((state) => state.open);
  const { open: openCalendar, isOpen } = useCalendarModal();

  return (
    <header className="bg-black-80 xl:px-0 px-3">
      <div className="max-w-[var(--max-w-default)] mx-auto flex   items-center justify-between h-[4.5rem]">
        <Link href={"/"}>
          <UiIcons.Logo className="min-[450px]:block hidden" />
          <UiIcons.LogoFavicon className="min-[450px]:hidden block" />
        </Link>

        <div className="flex items-center sm:gap-x-6 gap-3">
          <button disabled={isOpen} className={cn(iconBtnClass)}>
            <UiIcons.Notification />
          </button>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                disabled={isOpen}
                onClick={openModal}
                className={iconBtnClass}
              >
                <UiIcons.Calculator />
              </button>
            </TooltipTrigger>
            {!isOpen && <TooltipContent>Budgeting</TooltipContent>}
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                disabled={isOpen}
                onClick={openCalendar}
                className={iconBtnClass}
              >
                <UiIcons.Calendar />
              </button>
            </TooltipTrigger>
            {!isOpen && <TooltipContent>Calendar</TooltipContent>}
          </Tooltip>
          <button disabled={isOpen} className={iconBtnClass}>
            <UiIcons.MessageNotification />
          </button>

          {/* Profile */}

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                disabled={isOpen}
                className="sm:size-[2.4rem] size-[2rem] disabled:opacity-60 disabled:cursor-default hover:ring-3 transition-all duration-100 ring-neutral-300 shrink-0 relative rounded-full grid  place-items-center bg-white "
              >
                <span className="text-2xl font-medium  leading-4"> D</span>
              </button>
            </TooltipTrigger>
            {!isOpen && (
              <TooltipContent
                sideOffset={6}
                align="end"
                side="bottom"
                className="bg-[#F5F5F5]"
              >
                <p className="text-black-80 font-semibold ">Dylan Frank</p>
                <p className="text-neutral-400 mt-0.5">
                  dylanFrank96@gmail.com
                </p>
              </TooltipContent>
            )}
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
