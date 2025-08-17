import { cn } from "@/lib/utils";
import { UiIcons } from "../icons";

interface StatsCardProps {
  label: string;
  value: { color: string; val: string };
  statue: "increase" | "decrease";
  percent: string;
  arrowColor: string;
}

export function StatsCard({
  label,
  value,
  statue,
  percent,
  arrowColor,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border min-w-[189px] h-[73px] cursor-default  pl-3 flex flex-col justify-center">
      <span
        style={{ color: value.color }}
        className="text-lg font-semibold leading-[130%]"
      >
        {value.val}
      </span>
      <div className="flex items-center gap-x-2 mt-2">
        <span className="text-[#3D3D3D] font-medium text-xs">{label}</span>
        <div className="flex items-center gap-x-1">
          <UiIcons.ArrowDownCircle
            fill={arrowColor}
            className={cn(statue === "increase" ? "rotate-180" : "")}
          />
          <span className="text-xs">{percent}%</span>
        </div>
      </div>
    </div>
  );
}
