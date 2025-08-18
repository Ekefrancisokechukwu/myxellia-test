"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { StatsCard } from "./StatsCard";
import { Chart, MobileViewChart } from "./Chart";

export function SalesOverview() {
  const [activeFilter, setActiveFilter] = useState("1 year");

  return (
    <div className="bg-white rounded-2xl border py-4">
      <div className="flex sm:items-center items-start justify-between px-4">
        <div>
          <h3 className="font-semibold sm:text-xl text-lg">Sales Overview</h3>
          <p className="text-sm text-[#606060] mt-1">
            Showing overview Jan 2022 - Sep 2022
          </p>
        </div>
        <button className="border text-sm transition-colors hover:bg-gray-50 font-medium rounded-[72px] sm:py-4 py-2.5 px-2 sm:w-[11.1rem] w-max">
          View <span className="min-[430px]:inline hidden">Transactions</span>
        </button>
      </div>

      {/* stats and chart filter */}
      <div className="mt-4 flex items-center gap-x-3 justify-end pr-4">
        {["1 week", "1 month", "1 year"].map((item, i) => {
          const active = item === activeFilter;
          return (
            <button
              key={i}
              className={cn(
                "w-[80px] h-[33px] capitalize transition-colors hover:bg-neutral-100 duration-200 rounded-lg inline-flex items-center justify-center text-sm",
                active ? "bg-[#F5F5F5]" : ""
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Chart and Stats */}
      <div className="mt-3 grid lg:grid-cols-[1fr_auto] grid-cols-1 gap-y-3.5 gap-x-2 items-center border-t pt-4 px-4">
        <Chart />
        <MobileViewChart />

        <div className="grid min-[452px]:grid-cols-2 grid-cols-1  items-center sm:gap-3.5 gap-2.5">
          {/* Total Inflow */}
          <StatsCard
            label="Total Inflow"
            value={{ color: "#4545FE", val: "₦120,000,000.00" }}
            percent="2.5"
            statue="increase"
            arrowColor="#12B76A"
          />

          {/* MRR */}
          <StatsCard
            label="MRR"
            value={{ color: "#12B76A", val: "₦50,000,000.00" }}
            percent="2.5"
            statue="increase"
            arrowColor="#12B76A"
          />

          {/* Commission Revenue */}
          <StatsCard
            value={{ color: "#14B8A6", val: "₦200,000,000.00" }}
            label="Commission Revenue"
            percent="0.5"
            statue="decrease"
            arrowColor="#14B8A6"
          />

          {/* GMV */}
          <StatsCard
            label="GMV"
            value={{ color: "#F04438", val: "₦100,000,000.00" }}
            percent="0.5"
            statue="decrease"
            arrowColor="#F04438"
          />
        </div>
      </div>
    </div>
  );
}
