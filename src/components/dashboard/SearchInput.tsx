"use client";

import { CircleX } from "lucide-react";
import { UiIcons } from "../icons";
import { useState } from "react";

export function SearchInput() {
  const [value, setValue] = useState("");

  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2">
        <UiIcons.Search />
      </span>
      <input
        onChange={(e) => setValue(e.target.value)}
        value={value}
        id="search"
        placeholder="Search listings, users here..."
        className="min-[420px]:w-[20rem] w-full focus-visible:border-neutral-200 outline-0 focus-within:ring-1 ring-neutral-400 ring-offset-1  pl-12 pr-8 text-sm text-[#919191] h-[2.65rem] rounded-xl bg-[#F5F5F5] transition-[box-shadow,color]  border border-[#E4E4E4]"
      />
      {value && (
        <button
          onClick={() => setValue("")}
          className="absolute right-2 top-1/2 -translate-y-1/2"
        >
          <CircleX fill="#525252" stroke="#fff" />
        </button>
      )}
    </div>
  );
}
