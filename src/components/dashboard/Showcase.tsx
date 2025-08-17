import { hottest, mostClicked, Watchlisted } from "@/constants";
import { SliderView } from "./SliderView";

export function Showcase() {
  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3 ">
      <SliderView items={mostClicked} />
      <SliderView items={Watchlisted} />
      <SliderView items={hottest} />
    </div>
  );
}
