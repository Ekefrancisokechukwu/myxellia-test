"use client";

import { useState } from "react";
import { UiIcons } from "../icons";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SearchInput } from "../dashboard";
import { Menu } from "lucide-react";

const navs = [
  {
    icon: UiIcons.Home,
    label: "Dashboard",
  },

  {
    icon: UiIcons.Toolbox,
    label: "Listings",
  },
  {
    icon: UiIcons.User,
    label: "Users",
  },
  {
    icon: UiIcons.Request,
    label: "Request",
  },
  {
    icon: UiIcons.Scroll,
    label: "Applications",
  },
];

export function DashboardNav() {
  const [active, setActive] = useState("Dashboard");
  const [hoverIndicator, setHoverIndicator] = useState("");

  const mouseHover = (label: string) => {
    setHoverIndicator(label);
  };

  const handleMouseLeave = () => {
    setHoverIndicator("");
  };

  return (
    <div className="top-0 sticky w-full xl:px-0 px-3 z-20 bg-white border-b">
      <nav className="max-w-[var(--max-w-default)] mx-auto h-[65px]  flex justify-between gap-x-2 items-center">
        <div className="lg:flex hidden items-center">
          {navs.map((item, i) => {
            const Icon = item.icon;
            const activeItem = active === item.label;
            return (
              <button
                key={i}
                onMouseLeave={handleMouseLeave}
                onMouseEnter={() => mouseHover(item.label)}
                onClick={() => setActive(item.label)}
                className="inline-flex h-[2.37rem]  relative gap-x-2 xl:w-[10.5rem] w-[8rem] rounded-lg items-center justify-center px-4 py-2 z-10"
              >
                <Icon />{" "}
                <span
                  className={cn("text-sm", activeItem ? "font-semibold" : "")}
                >
                  {item.label}
                </span>
                {(hoverIndicator || active) === item.label && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg -z-10 bg-[#F5F5F5]"
                  />
                )}
              </button>
            );
          })}
        </div>
        <button className="lg:hidden inline-flex p-1">
          <Menu />
        </button>

        {/* Search */}
        <SearchInput />
      </nav>
    </div>
  );
}
