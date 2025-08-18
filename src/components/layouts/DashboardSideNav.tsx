"use client";

import { navs } from "@/constants";
import { cn } from "@/lib/utils";
import { useSideNavStore } from "@/store";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

export function DashboardSideNav() {
  const [active, setActive] = useState("Dashboard");
  const { close, isOpen } = useSideNavStore();

  return (
    <>
      {isOpen && (
        <div
          onClick={close}
          className="fixed top-0 lg:hidden block  z-50 left-0 h-screen w-full bg-black/35"
        />
      )}

      <aside
        className={cn(
          "h-screen top-0 lg:hidden block transition-transform duration-200 left-0 fixed px-4 pt-4 pb-10  max-w-[20rem] w-full bg-white  z-50",
          isOpen ? "translate-0" : "-translate-x-full"
        )}
      >
        <div className="flex justify-end">
          <button
            onClick={close}
            className="p-1  active:bg-neutral-200 border rounded-lg"
          >
            <X />
          </button>
        </div>

        <div className="mt-5 flex flex-col">
          {navs.map((item, i) => {
            const activeItem = active === item.label;

            return (
              <button
                key={i}
                className={cn(
                  "w-full py-2 px-3 inline-flex rounded-2xl items-center ",
                  activeItem ? "bg-neutral-100" : ""
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
