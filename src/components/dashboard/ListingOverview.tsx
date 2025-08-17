import { ChevronRight } from "lucide-react";
import { UiIcons } from "../icons";

export function ListingOverview() {
  return (
    <div className="border rounded-2xl overflow-hidden flex-1">
      <div className="flex items-center bg-[#F9FAFB] p-3 justify-between">
        <div className="flex items-center gap-x-2.5">
          <UiIcons.Building />
          <span className="text-sm leading-[100%] font-medium text-[#292929]">
            Listings Overview
          </span>
        </div>
        <button className="inline-flex hover:scale-105 origin-top-left transition-transform rounded-md items-center justify-center text-xs text-[#4545FE] font-medium gap-x-0.5">
          View all <ChevronRight size={15} color="#4545FE" />
        </button>
      </div>
      <div className="p-5 border-t bg-white flex items-center justify-between">
        <div className="flex flex-col  gap-y-2 ">
          <span className=" text-sm font-medium text-[#525252]">Total</span>
          <span className="font-semibold text-2xl leading-[38px]">1.8k</span>
        </div>
        <div className="flex flex-col  gap-y-2 ">
          <span className=" text-sm font-medium text-[#525252]">Active</span>
          <span className="font-semibold text-2xl leading-[38px]">80</span>
        </div>
        <div className="flex flex-col  gap-y-2 ">
          <span className=" text-sm font-medium text-[#525252]">Archived</span>
          <span className="font-semibold text-2xl leading-[38px]">1k</span>
        </div>
      </div>
    </div>
  );
}
