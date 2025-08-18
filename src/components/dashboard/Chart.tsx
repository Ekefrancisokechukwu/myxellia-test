"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";
import { UiIcons } from "../icons";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Sample recruitment data
const fullData = [
  { month: "Jan", applications: 35, interviews: 28, hires: 12 },
  { month: "Feb", applications: 5, interviews: 27, hires: 8 },
  { month: "Mar", applications: 15, interviews: 6, hires: 3 },
  { month: "Apr", applications: 15, interviews: 25, hires: 9 },
  { month: "May", applications: 12, interviews: 3, hires: 7 },
  { month: "Jun", applications: 37, interviews: 49, hires: 6 },
  { month: "Jul", applications: 24, interviews: 36, hires: 18 },
  { month: "Aug", applications: 24, interviews: 6, hires: 19 },
  { month: "Sep", applications: 37, interviews: 33, hires: 6 },
  { month: "Oct", applications: 28, interviews: 22, hires: 14 },
  { month: "Nov", applications: 31, interviews: 18, hires: 11 },
  { month: "Dec", applications: 19, interviews: 25, hires: 8 },
];

const chartConfig = {
  applications: {
    label: "Applications",
    color: "hsl(221, 83%, 53%)",
  },
  interviews: {
    label: "Interviews",
    color: "hsl(142, 76%, 36%)",
  },
  hires: {
    label: "Hires",
    color: "hsl(0, 84%, 60%)",
  },
};

export function Chart() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
  };

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 80;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <div className="lg:flex hidden items-center flex-1 ">
      {/* scroll left */}
      <button
        onClick={() => scroll("left")}
        disabled={!canScrollLeft}
        className=" disabled:cursor-default disabled:opacity-45 p-1 size-[1.13rem] shrink-0 lg:grid hidden place-items-center bg-[#F5F5F5] rounded-full"
      >
        <UiIcons.CaretArrowLeft />
      </button>

      <div className="xl:max-w-[24rem] max-w-full  scrollbar-hide flex  w-full flex-1 px-1">
        <div className="flex-shrink-0 w-10   relative">
          <ChartContainer
            config={chartConfig}
            className="max-h-[190px]  h-full"
          >
            <BarChart data={fullData} width={48} height={300}>
              <YAxis
                axisLine={false}
                tickLine={false}
                tickMargin={13}
                domain={[0, 50]}
                ticks={[0, 10, 20, 30, 40, 50]}
                width={48}
                tick={{ fontSize: 10, fill: "#919191" }}
                tickFormatter={(value) => `${value}m`}
              />
            </BarChart>
          </ChartContainer>
        </div>

        <div
          ref={scrollRef}
          className={cn(
            "overflow-x-auto  scrollbar-hide  ",
            canScrollRight
              ? "inset-shadow-[-4px_0px_9px_0px_#0000000A]"
              : "inset-shadow-[4px_0px_9px_0px_#0000000A]"
          )}
        >
          <ChartContainer
            config={chartConfig}
            className="max-h-[170px] w-[30rem] "
            style={{ minWidth: "100%" }}
          >
            <ResponsiveContainer>
              <BarChart
                data={fullData}
                barCategoryGap={50}
                barSize={4}
                margin={{ bottom: -2, left: 0 }}
              >
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={2}
                  tick={{ fontSize: 10, fill: "#919191" }}
                />

                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="applications" fill="var(--color-applications)" />
                <Bar dataKey="interviews" fill="var(--color-interviews)" />
                <Bar dataKey="hires" fill="var(--color-hires)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* scroll right */}
      <button
        onClick={() => scroll("right")}
        disabled={!canScrollRight}
        className="bg-[#F5F5F5] p-1 disabled:cursor-default disabled:opacity-45 size-[1.13rem] shrink-0 lg:grid hidden place-items-center rounded-full"
      >
        <UiIcons.CaretArrowRIght />
      </button>
    </div>
  );
}

export function MobileViewChart() {
  return (
    <div className="lg:hidden block">
      <ChartContainer config={chartConfig} className="max-h-[170px] w-full">
        <ResponsiveContainer>
          <BarChart
            data={fullData}
            barCategoryGap={50}
            barSize={4}
            margin={{ bottom: -2, left: -32 }}
          >
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tickMargin={2}
              tick={{ fontSize: 10, fill: "#919191" }}
            />
            <YAxis
              tickFormatter={(value) => `${value}m`}
              axisLine={false}
              tickLine={false}
              // tickMargin={2}
              tick={{ fontSize: 10, fill: "#919191" }}
            />
            <Bar dataKey="applications" fill="var(--color-applications)" />
            <Bar dataKey="interviews" fill="var(--color-interviews)" />
            <Bar dataKey="hires" fill="var(--color-hires)" />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
