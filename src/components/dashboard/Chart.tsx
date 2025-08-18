"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";
import { UiIcons } from "../icons";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const fullData = [
  { month: "Jan", total_inflow: 35, MRR: 28, GMV: 12 },
  { month: "Feb", total_inflow: 5, MRR: 27, GMV: 8 },
  { month: "Mar", total_inflow: 15, MRR: 6, GMV: 3 },
  { month: "Apr", total_inflow: 15, MRR: 25, GMV: 9 },
  { month: "May", total_inflow: 12, MRR: 3, GMV: 7 },
  { month: "Jun", total_inflow: 37, MRR: 49, GMV: 6 },
  { month: "Jul", total_inflow: 24, MRR: 36, GMV: 18 },
  { month: "Aug", total_inflow: 24, MRR: 6, GMV: 19 },
  { month: "Sep", total_inflow: 37, MRR: 33, GMV: 6 },
  { month: "Oct", total_inflow: 28, MRR: 22, GMV: 14 },
  { month: "Nov", total_inflow: 31, MRR: 18, GMV: 11 },
  { month: "Dec", total_inflow: 19, MRR: 25, GMV: 8 },
];

const chartConfig = {
  total_inflow: {
    label: "Total Inflow",
    color: "hsl(221, 83%, 53%)",
  },
  MRR: {
    label: "MRR",
    color: "hsl(142, 76%, 36%)",
  },
  GMV: {
    label: "GMV",
    color: "hsl(0, 84%, 60%)",
  },
};

export function Chart() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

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

      {isMounted ? (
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
                <Bar dataKey="total_inflow" fill="var(--color-total_inflow)" />
                <Bar dataKey="MRR" fill="var(--color-MRR)" />
                <Bar dataKey="GMV" fill="var(--color-GMV)" />
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      ) : (
        <div className="bg-neutral-100 flex-1 rounded-xl animate-pulse  h-[170px] self-stretch"></div>
      )}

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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="lg:hidden block">
      {isMounted ? (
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
                tick={{ fontSize: 10, fill: "#919191" }}
              />
              <Bar dataKey="total_inflow" fill="var(--color-total_inflow)" />
              <Bar dataKey="MRR" fill="var(--color-MRR)" />
              <Bar dataKey="GMV" fill="var(--color-GMV)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      ) : (
        <div className="bg-neutral-100 flex-1 rounded-xl animate-pulse   h-[170px]  w-full"></div>
      )}
    </div>
  );
}
